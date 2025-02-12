package server

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"

	"go-openrouter-server/internal/openrouter"
)

// handleChatCompletions returns a handler for chat completions
func (s *Server) handleChatCompletions() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req openrouter.ChatCompletionRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, fmt.Sprintf("invalid request body: %v", err), http.StatusBadRequest)
			return
		}

		// Check if a companion ID is provided
		companionID := r.URL.Query().Get("companion_id")
		if companionID != "" {
			companion, err := s.companionService.GetCompanion(r.Context(), companionID)
			if err != nil {
				http.Error(w, fmt.Sprintf("companion not found: %v", err), http.StatusNotFound)
				return
			}

			// Set the model from the companion
			req.Model = companion.Model

			// Add system message with companion instructions
			systemMsg := openrouter.Message{
				Role:    "system",
				Content: companion.Instructions,
			}
			req.Messages = append([]openrouter.Message{systemMsg}, req.Messages...)
		}

		ctx := r.Context()
		resp, err := s.openRouter.ChatCompletion(ctx, &req)
		if err != nil {
			if orErr, ok := err.(*openrouter.Error); ok {
				switch orErr.Type {
				case openrouter.ErrAuthentication:
					http.Error(w, orErr.Error(), http.StatusUnauthorized)
				case openrouter.ErrInvalidRequest:
					http.Error(w, orErr.Error(), http.StatusBadRequest)
				default:
					http.Error(w, orErr.Error(), http.StatusInternalServerError)
				}
				return
			}
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		if err := json.NewEncoder(w).Encode(resp); err != nil {
			fmt.Printf("failed to encode response: %v\n", err)
		}
	}
}

// handleStreamChatCompletions returns a handler for streaming chat completions
func (s *Server) handleStreamChatCompletions() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req openrouter.ChatCompletionRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, fmt.Sprintf("invalid request body: %v", err), http.StatusBadRequest)
			return
		}

		// Check if a companion ID is provided
		companionID := r.URL.Query().Get("companion_id")
		if companionID != "" {
			companion, err := s.companionService.GetCompanion(r.Context(), companionID)
			if err != nil {
				http.Error(w, fmt.Sprintf("companion not found: %v", err), http.StatusNotFound)
				return
			}

			// Set the model from the companion
			req.Model = companion.Model

			// Add system message with companion instructions
			systemMsg := openrouter.Message{
				Role:    "system",
				Content: companion.Instructions,
			}
			req.Messages = append([]openrouter.Message{systemMsg}, req.Messages...)
		}

		// Set headers for SSE
		w.Header().Set("Content-Type", "text/event-stream")
		w.Header().Set("Cache-Control", "no-cache")
		w.Header().Set("Connection", "keep-alive")
		w.Header().Set("Transfer-Encoding", "chunked")

		ctx := r.Context()
		respChan, errChan := s.openRouter.StreamChatCompletion(ctx, &req)

		flusher, ok := w.(http.Flusher)
		if !ok {
			http.Error(w, "Streaming unsupported!", http.StatusInternalServerError)
			return
		}

		// Stream the response
		for {
			select {
			case <-ctx.Done():
				return
			case err := <-errChan:
				if err != nil {
					// Send error as SSE
					writeSSE(w, fmt.Sprintf("error: %v", err))
				}
				return
			case resp, ok := <-respChan:
				if !ok {
					// Channel closed, end streaming
					writeSSE(w, "[DONE]")
					return
				}
				// Send response as SSE
				data, err := json.Marshal(resp)
				if err != nil {
					writeSSE(w, fmt.Sprintf("error: failed to marshal response: %v", err))
					return
				}
				writeSSE(w, string(data))
				flusher.Flush()
			}
		}
	}
}

// writeSSE writes a server-sent event to the response writer
func writeSSE(w io.Writer, data string) {
	fmt.Fprintf(w, "data: %s\n\n", data)
}
