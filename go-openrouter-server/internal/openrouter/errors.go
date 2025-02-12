package openrouter

import "fmt"

// ErrType represents the type of error that occurred
type ErrType string

const (
	// ErrInvalidRequest indicates the request was invalid
	ErrInvalidRequest ErrType = "invalid_request"
	// ErrAuthentication indicates an authentication error
	ErrAuthentication ErrType = "authentication"
	// ErrAPIError indicates an error from the OpenRouter API
	ErrAPIError ErrType = "api_error"
	// ErrInternal indicates an internal error
	ErrInternal ErrType = "internal"
)

// Error represents a custom error type for the OpenRouter client
type Error struct {
	Type    ErrType
	Message string
	Err     error
}

// Error implements the error interface
func (e *Error) Error() string {
	if e.Err != nil {
		return fmt.Sprintf("%s: %s: %v", e.Type, e.Message, e.Err)
	}
	return fmt.Sprintf("%s: %s", e.Type, e.Message)
}

// NewError creates a new Error instance
func NewError(errType ErrType, message string, err error) *Error {
	return &Error{
		Type:    errType,
		Message: message,
		Err:     err,
	}
}

// IsErrorType checks if an error is of a specific ErrType
func IsErrorType(err error, errType ErrType) bool {
	if err == nil {
		return false
	}
	if e, ok := err.(*Error); ok {
		return e.Type == errType
	}
	return false
}

// Unwrap implements the errors.Unwrap interface
func (e *Error) Unwrap() error {
	return e.Err
}
