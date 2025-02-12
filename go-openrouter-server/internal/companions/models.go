package companions

import (
	"encoding/json"
	"net/url"
	"time"
)

// isValidURL checks if a string is a valid URL
func isValidURL(str string) bool {
	u, err := url.Parse(str)
	return err == nil && u.Scheme != "" && u.Host != ""
}

// PersonalityTrait represents a single personality trait with a name and description
type PersonalityTrait struct {
	Name        string `json:"name"`
	Description string `json:"description"`
}

// Companion represents an AI companion with specific traits and personality
type Companion struct {
	ID                string             `json:"id" db:"id"`
	Name              string             `json:"name" db:"name"`
	PersonalityTraits []PersonalityTrait `json:"personalityTraits" db:"personality_traits"`
	Instructions      string             `json:"instructions" db:"instructions"`
	Description       *string            `json:"description,omitempty" db:"description"`
	ImageURL          *string            `json:"imageUrl,omitempty" db:"image_url"`
	ImageURLThumbnail *string            `json:"imageUrlThumbnail,omitempty" db:"image_url_thumbnail"`
	CreatedAt         time.Time          `json:"createdAt" db:"created_at"`
	UpdatedAt         time.Time          `json:"updatedAt" db:"updated_at"`
	CreatorID         *string            `json:"creatorId,omitempty" db:"creator_id"`
	CreatorName       *string            `json:"creatorName,omitempty" db:"creator_name"`
	Visibility        *string            `json:"visibility,omitempty" db:"visibility"`
	Category          *string            `json:"category,omitempty" db:"category"`
	Model             *string            `json:"model,omitempty" db:"model"`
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
	if c.Description != nil && len(*c.Description) > 500 {
		return &ValidationError{Field: "description", Message: "Description cannot exceed 500 characters"}
	}
	if c.Category == nil || *c.Category == "" {
		return &ValidationError{Field: "category", Message: "Category is required"}
	}
	if len(*c.Category) > 50 {
		return &ValidationError{Field: "category", Message: "Category cannot exceed 50 characters"}
	}
	if c.ImageURL != nil {
		if len(*c.ImageURL) > 2048 {
			return &ValidationError{Field: "image_url", Message: "Image URL cannot exceed 2048 characters"}
		}
		if !isValidURL(*c.ImageURL) {
			return &ValidationError{Field: "image_url", Message: "Invalid image URL format"}
		}
	}
	if c.ImageURLThumbnail != nil {
		if len(*c.ImageURLThumbnail) > 2048 {
			return &ValidationError{Field: "image_url_thumbnail", Message: "Thumbnail URL cannot exceed 2048 characters"}
		}
		if !isValidURL(*c.ImageURLThumbnail) {
			return &ValidationError{Field: "image_url_thumbnail", Message: "Invalid thumbnail URL format"}
		}
	}
	if c.Model == nil || *c.Model == "" {
		return &ValidationError{Field: "model", Message: "Model is required"}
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
