package openrouter

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
)

const (
	baseURL = "https://openrouter.ai/api/v1"
)

// Client defines the interface for interacting with the OpenRouter API
type Client interface {
	// ChatCompletion sends a chat completion request to the OpenRouter API
	ChatCompletion(ctx context.Context, req *ChatCompletionRequest) (*ChatCompletionResponse, error)

	// StreamChatCompletion streams a chat completion response from the OpenRouter API
	StreamChatCompletion(ctx context.Context, req *ChatCompletionRequest) (<-chan *ChatCompletionResponse, <-chan error)
}

// clientImpl implements the Client interface
type clientImpl struct {
	apiKey     string
	httpClient *http.Client
	appName    string // Optional: For HTTP-Referer header
	appURL     string // Optional: For X-Title header
}

// ClientOption defines a function type for configuring the client
type ClientOption func(*clientImpl)

// WithAppInfo sets the app name and URL for request headers
func WithAppInfo(name, url string) ClientOption {
	return func(c *clientImpl) {
		c.appName = name
		c.appURL = url
	}
}

// NewClient creates a new OpenRouter API client
func NewClient(apiKey string, opts ...ClientOption) Client {
	client := &clientImpl{
		apiKey:     apiKey,
		httpClient: &http.Client{},
	}

	// Apply options
	for _, opt := range opts {
		opt(client)
	}

	return client
}

// ChatCompletion implements the ChatCompletion method of the Client interface
func (c *clientImpl) ChatCompletion(ctx context.Context, req *ChatCompletionRequest) (*ChatCompletionResponse, error) {
	url := fmt.Sprintf("%s/chat/completions", baseURL)

	body, err := json.Marshal(req)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal request: %w", err)
	}

	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}

	c.setHeaders(httpReq)

	resp, err := c.httpClient.Do(httpReq)
	if err != nil {
		return nil, fmt.Errorf("failed to send request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		var errResp ErrorResponse
		if err := json.NewDecoder(resp.Body).Decode(&errResp); err != nil {
			return nil, fmt.Errorf("request failed with status %d", resp.StatusCode)
		}
		return nil, fmt.Errorf("API error: %s (code: %d)", errResp.Error.Message, errResp.Error.Code)
	}

	var result ChatCompletionResponse
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, fmt.Errorf("failed to decode response: %w", err)
	}

	return &result, nil
}

// StreamChatCompletion implements the StreamChatCompletion method of the Client interface
func (c *clientImpl) StreamChatCompletion(ctx context.Context, req *ChatCompletionRequest) (<-chan *ChatCompletionResponse, <-chan error) {
	responseChan := make(chan *ChatCompletionResponse)
	errChan := make(chan error, 1)

	req.Stream = true
	url := fmt.Sprintf("%s/chat/completions", baseURL)

	body, err := json.Marshal(req)
	if err != nil {
		errChan <- fmt.Errorf("failed to marshal request: %w", err)
		close(responseChan)
		close(errChan)
		return responseChan, errChan
	}

	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		errChan <- fmt.Errorf("failed to create request: %w", err)
		close(responseChan)
		close(errChan)
		return responseChan, errChan
	}

	c.setHeaders(httpReq)

	go func() {
		defer close(responseChan)
		defer close(errChan)

		resp, err := c.httpClient.Do(httpReq)
		if err != nil {
			errChan <- fmt.Errorf("failed to send request: %w", err)
			return
		}
		defer resp.Body.Close()

		if resp.StatusCode != http.StatusOK {
			var errResp ErrorResponse
			if err := json.NewDecoder(resp.Body).Decode(&errResp); err != nil {
				errChan <- fmt.Errorf("request failed with status %d", resp.StatusCode)
				return
			}
			errChan <- fmt.Errorf("API error: %s (code: %d)", errResp.Error.Message, errResp.Error.Code)
			return
		}

		reader := bufio.NewReader(resp.Body)
		for {
			select {
			case <-ctx.Done():
				return
			default:
				line, err := reader.ReadBytes('\n')
				if err != nil {
					if err != io.EOF {
						errChan <- fmt.Errorf("failed to read response: %w", err)
					}
					return
				}

				// Skip empty lines and comments
				if len(line) == 0 || bytes.HasPrefix(line, []byte(":")) {
					continue
				}

				// Remove "data: " prefix if present
				data := bytes.TrimPrefix(line, []byte("data: "))
				if string(data) == "[DONE]" {
					return
				}

				var response ChatCompletionResponse
				if err := json.Unmarshal(data, &response); err != nil {
					errChan <- fmt.Errorf("failed to decode response: %w", err)
					return
				}

				responseChan <- &response
			}
		}
	}()

	return responseChan, errChan
}

// setHeaders sets the required headers for the OpenRouter API request
func (c *clientImpl) setHeaders(req *http.Request) {
	req.Header.Set("Authorization", fmt.Sprintf("Bearer %s", c.apiKey))
	req.Header.Set("Content-Type", "application/json")

	if c.appName != "" {
		req.Header.Set("X-Title", c.appName)
	}
	if c.appURL != "" {
		req.Header.Set("HTTP-Referer", c.appURL)
	}
}
