package companions

import (
	"context"
	"time"

	"github.com/google/uuid"
)

// Service provides business logic for managing companions
type Service struct {
	store Store
}

// NewService creates a new companion service
func NewService(store Store) *Service {
	return &Service{
		store: store,
	}
}

// CreateCompanion creates a new companion
func (s *Service) CreateCompanion(ctx context.Context, companion *Companion) error {
	companion.CreatedAt = time.Now()
	companion.UpdatedAt = companion.CreatedAt
	return s.store.Create(ctx, companion)
}

// GetCompanion retrieves a companion by ID
func (s *Service) GetCompanion(ctx context.Context, id string) (*Companion, error) {
	return s.store.Get(ctx, id)
}

// ListCompanions retrieves all companions
func (s *Service) ListCompanions(ctx context.Context) ([]*Companion, error) {
	return s.store.List(ctx)
}

// UpdateCompanion modifies an existing companion
func (s *Service) UpdateCompanion(ctx context.Context, companion *Companion) error {
	companion.UpdatedAt = time.Now()
	return s.store.Update(ctx, companion)
}

// DeleteCompanion removes a companion
func (s *Service) DeleteCompanion(ctx context.Context, id string) error {
	return s.store.Delete(ctx, id)
}

// Close releases resources used by the service
func (s *Service) Close() {
	s.store.Close()
}

// CreateCompanionRequest represents the request to create a new companion
type CreateCompanionRequest struct {
	Name              string             `json:"name"`
	PersonalityTraits []PersonalityTrait `json:"personality_traits"`
	Model             string             `json:"model,omitempty"` // If empty, will use default model
	Instructions      string             `json:"instructions"`
	Description       string             `json:"description,omitempty"`
	Category          string             `json:"category"`
	Visibility        string             `json:"visibility,omitempty"`
}

// ToCompanion converts the request to a Companion entity with user information
func (r *CreateCompanionRequest) ToCompanion(userID string, userName string) *Companion {
	model := r.Model
	if model == "" {
		model = "sophosympatheia/rogue-rose-103b-v0.2:free" // Default model
	}

	visibility := r.Visibility
	if visibility == "" {
		visibility = "public" // Default visibility
	}

	var description *string
	if r.Description != "" {
		desc := r.Description
		description = &desc
	}

	var creatorName *string
	if userName != "" {
		creatorName = &userName
	}

	creatorID := userID
	category := r.Category

	return &Companion{
		ID:                uuid.New().String(),
		Name:              r.Name,
		PersonalityTraits: r.PersonalityTraits,
		Instructions:      r.Instructions,
		Description:       description,
		Model:             &model,
		CreatorID:         &creatorID,
		CreatorName:       creatorName,
		Visibility:        &visibility,
		Category:          &category,
	}
}

// UpdateCompanionRequest represents the request to update an existing companion
type UpdateCompanionRequest struct {
	Name              string             `json:"name"`
	PersonalityTraits []PersonalityTrait `json:"personality_traits"`
	Model             string             `json:"model"`
	Instructions      string             `json:"instructions"`
	Description       string             `json:"description,omitempty"`
	Category          string             `json:"category"`
	Visibility        string             `json:"visibility,omitempty"`
}

// ToCompanion converts the request to a Companion entity
func (r *UpdateCompanionRequest) ToCompanion(id string) *Companion {
	var description *string
	if r.Description != "" {
		desc := r.Description
		description = &desc
	}

	visibility := r.Visibility
	if visibility == "" {
		visibility = "public"
	}

	model := r.Model
	category := r.Category

	return &Companion{
		ID:                id,
		Name:              r.Name,
		PersonalityTraits: r.PersonalityTraits,
		Model:             &model,
		Instructions:      r.Instructions,
		Description:       description,
		Category:          &category,
		Visibility:        &visibility,
	}
}
