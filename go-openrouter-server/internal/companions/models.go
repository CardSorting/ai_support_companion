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
		return &ValidationError{Field: "name", Message: "name is required"}
	}
	if len(c.PersonalityTraits) == 0 {
		return &ValidationError{Field: "personality_traits", Message: "at least one personality trait is required"}
	}
	if c.Model == "" {
		return &ValidationError{Field: "model", Message: "model is required"}
	}
	if c.Instructions == "" {
		return &ValidationError{Field: "instructions", Message: "instructions are required"}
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
