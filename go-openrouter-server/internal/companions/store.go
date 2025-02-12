package companions

import (
	"context"
	"errors"
	"fmt"

	"go-openrouter-server/internal/config"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

// Store defines the interface for companion storage operations
type Store interface {
	Create(ctx context.Context, companion *Companion) error
	Get(ctx context.Context, id string) (*Companion, error)
	List(ctx context.Context) ([]*Companion, error)
	Update(ctx context.Context, companion *Companion) error
	Delete(ctx context.Context, id string) error
	Close()
}

// PostgresStore implements the Store interface using PostgreSQL
type PostgresStore struct {
	pool   *pgxpool.Pool
	config *config.Config
}

// NewPostgresStore creates a new PostgreSQL store instance
func NewPostgresStore(ctx context.Context, url string, cfg *config.Config) (*PostgresStore, error) {
	config, err := pgxpool.ParseConfig(url)
	if err != nil {
		return nil, fmt.Errorf("error parsing database URL: %w", err)
	}

	pool, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		return nil, fmt.Errorf("error connecting to the database: %w", err)
	}

	// Test the connection
	if err := pool.Ping(ctx); err != nil {
		return nil, fmt.Errorf("error connecting to the database: %w", err)
	}

	store := &PostgresStore{
		pool:   pool,
		config: cfg,
	}

	// Initialize the database schema
	if err := store.initSchema(ctx); err != nil {
		return nil, fmt.Errorf("error initializing schema: %w", err)
	}

	return store, nil
}

// initSchema creates the necessary database tables if they don't exist
func (s *PostgresStore) initSchema(ctx context.Context) error {
	query := `
CREATE TABLE IF NOT EXISTS companions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    personality_traits JSONB NOT NULL,
    model VARCHAR(255) NOT NULL,
    instructions TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    image_url_thumbnail TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    creator_id UUID,
    creator_name TEXT,
    visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
    category VARCHAR(50) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_companions_creator_id ON companions(creator_id);
COMMENT ON COLUMN companions.creator_id IS 'Identifier of the user who created this companion';

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS companions_updated_at ON companions;
CREATE TRIGGER companions_updated_at
    BEFORE UPDATE ON companions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();
`

	_, err := s.pool.Exec(ctx, query)
	return err
}

// Create stores a new companion in the database
func (s *PostgresStore) Create(ctx context.Context, companion *Companion) error {
	if err := companion.Validate(); err != nil {
		return err
	}

	traitsJSON, err := companion.PersonalityTraitsToJSON()
	if err != nil {
		return fmt.Errorf("error converting personality traits to JSON: %w", err)
	}

	query := `
INSERT INTO companions (
    name, personality_traits, model, instructions, description,
    image_url, image_url_thumbnail, creator_id, creator_name,
    visibility, category
)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
RETURNING id, created_at, updated_at`

	return s.pool.QueryRow(ctx, query,
		companion.Name,
		traitsJSON,
		companion.Model,
		companion.Instructions,
		companion.Description,
		companion.ImageURL,
		companion.ImageURLThumbnail,
		companion.CreatorID,
		companion.CreatorName,
		companion.Visibility,
		companion.Category,
	).Scan(&companion.ID, &companion.CreatedAt, &companion.UpdatedAt)
}

// Get retrieves a companion by ID
func (s *PostgresStore) Get(ctx context.Context, id string) (*Companion, error) {
	query := `
SELECT 
    id, name, personality_traits, model, instructions, description,
    image_url, image_url_thumbnail, created_at, updated_at,
    creator_id, creator_name, visibility, category
FROM companions
WHERE id = $1`

	companion := &Companion{}
	var traitsJSON string

	err := s.pool.QueryRow(ctx, query, id).Scan(
		&companion.ID,
		&companion.Name,
		&traitsJSON,
		&companion.Model,
		&companion.Instructions,
		&companion.Description,
		&companion.ImageURL,
		&companion.ImageURLThumbnail,
		&companion.CreatedAt,
		&companion.UpdatedAt,
		&companion.CreatorID,
		&companion.CreatorName,
		&companion.Visibility,
		&companion.Category,
	)

	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, fmt.Errorf("companion not found: %s", id)
		}
		return nil, err
	}

	if err := companion.PersonalityTraitsFromJSON(traitsJSON); err != nil {
		return nil, fmt.Errorf("error parsing personality traits: %w", err)
	}

	return companion, nil
}

// List retrieves all companions
func (s *PostgresStore) List(ctx context.Context) ([]*Companion, error) {
	query := `
SELECT 
    id, name, personality_traits,
    COALESCE(model, 'sophosympatheia/rogue-rose-103b-v0.2:free') as model,
    instructions, description,
    image_url, image_url_thumbnail, created_at, updated_at,
    creator_id,
    creator_name,
    COALESCE(visibility, 'public') as visibility,
    COALESCE(category, 'general') as category
FROM companions
ORDER BY created_at DESC`

	rows, err := s.pool.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var companions []*Companion
	for rows.Next() {
		companion := &Companion{}
		var traitsJSON string

		err := rows.Scan(
			&companion.ID,
			&companion.Name,
			&traitsJSON,
			&companion.Model,
			&companion.Instructions,
			&companion.Description,
			&companion.ImageURL,
			&companion.ImageURLThumbnail,
			&companion.CreatedAt,
			&companion.UpdatedAt,
			&companion.CreatorID,
			&companion.CreatorName,
			&companion.Visibility,
			&companion.Category,
		)
		if err != nil {
			return nil, err
		}

		if err := companion.PersonalityTraitsFromJSON(traitsJSON); err != nil {
			return nil, fmt.Errorf("error parsing personality traits: %w", err)
		}

		companions = append(companions, companion)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return companions, nil
}

// Update modifies an existing companion
func (s *PostgresStore) Update(ctx context.Context, companion *Companion) error {
	if err := companion.Validate(); err != nil {
		return err
	}

	traitsJSON, err := companion.PersonalityTraitsToJSON()
	if err != nil {
		return fmt.Errorf("error converting personality traits to JSON: %w", err)
	}

	query := `
UPDATE companions
SET name = $1, personality_traits = $2, model = $3, instructions = $4, description = $5,
    image_url = $6, image_url_thumbnail = $7, creator_name = $8, visibility = $9,
    category = $10
WHERE id = $11
RETURNING updated_at`

	result, err := s.pool.Exec(ctx, query,
		companion.Name,
		traitsJSON,
		companion.Model,
		companion.Instructions,
		companion.Description,
		companion.ImageURL,
		companion.ImageURLThumbnail,
		companion.CreatorName,
		companion.Visibility,
		companion.Category,
		companion.ID,
	)

	if err != nil {
		return err
	}

	if result.RowsAffected() == 0 {
		return fmt.Errorf("companion not found: %s", companion.ID)
	}

	return nil
}

// Delete removes a companion from the database
func (s *PostgresStore) Delete(ctx context.Context, id string) error {
	result, err := s.pool.Exec(ctx, "DELETE FROM companions WHERE id = $1", id)
	if err != nil {
		return err
	}

	if result.RowsAffected() == 0 {
		return fmt.Errorf("companion not found: %s", id)
	}

	return nil
}

// Close releases the database connection pool
func (s *PostgresStore) Close() {
	s.pool.Close()
}
