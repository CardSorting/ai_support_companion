package companions

import (
	"encoding/json"
	"time"
)

// Companion represents an AI companion with specific traits and personality
type Companion struct {
	ID                string    `json:"id"`
	Name              string    `json:"name"`
	PersonalityTraits []string  `json:"personality_traits"`
	Model             string    `json:"model"`
	Instructions      string    `json:"instructions"`
	Description       string    `json:"description,omitempty"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`
}

// PersonalityTraitsToJSON converts personality traits to JSON string for storage
func (c *Companion) PersonalityTraitsToJSON() (string, error) {
	data, err := json.Marshal(c.PersonalityTraits)
	if err != nil {
		return "", err
	}
	return string(data), nil
}

// PersonalityTraitsFromJSON converts JSON string to personality traits array
func (c *Companion) PersonalityTraitsFromJSON(data string) error {
	return json.Unmarshal([]byte(data), &c.PersonalityTraits)
}

// Validate ensures the companion data is valid
func (c *Companion) Validate() error {
	if c.Name == "" {
		return &ValidationError{Field: "name", Message: "Name is required"}
	}
	if len(c.Name) < 2 {
		return &ValidationError{Field: "name", Message: "Name must be at least 2 characters long"}
	}
	if len(c.PersonalityTraits) == 0 {
		return &ValidationError{Field: "personality_traits", Message: "At least one personality trait is required"}
	}
	if c.Model == "" {
		return &ValidationError{Field: "model", Message: "Model is required"}
	}
	if c.Instructions == "" {
		return &ValidationError{Field: "instructions", Message: "Instructions are required"}
	}
	if len(c.Instructions) < 50 {
		return &ValidationError{Field: "instructions", Message: "Instructions must be at least 50 characters long"}
	}
	// Add max length validations for security
	if len(c.Name) > 100 {
		return &ValidationError{Field: "name", Message: "Name cannot exceed 100 characters"}
	}
	if len(c.Instructions) > 2000 {
		return &ValidationError{Field: "instructions", Message: "Instructions cannot exceed 2000 characters"}
	}
	if len(c.Description) > 500 {
		return &ValidationError{Field: "description", Message: "Description cannot exceed 500 characters"}
	}
	return nil
}

// ValidationError represents a validation error for companion data
type ValidationError struct {
	Field   string
	Message string
}

func (e *ValidationError) Error() string {
	return e.Message
}
