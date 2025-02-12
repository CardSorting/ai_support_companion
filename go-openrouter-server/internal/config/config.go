package config

import (
	"errors"
	"os"
	"path/filepath"

	"github.com/joho/godotenv"
)

const (
	// DefaultModel is the fixed model used for all chat completions
	DefaultModel = "sophosympatheia/rogue-rose-103b-v0.2:free"
)

// Config holds all configuration for the application
type Config struct {
	Model            string
	OpenRouterAPIKey string
	ServerPort       string
	ServerHost       string
	SupabaseURL      string
	SupabaseKey      string
}

// New creates a new Config instance
func New() (*Config, error) {
	// Load .env file from the project root
	if err := loadEnvFile(); err != nil {
		return nil, err
	}

	apiKey := os.Getenv("OPENROUTER_API_KEY")
	if apiKey == "" {
		return nil, errors.New("OPENROUTER_API_KEY environment variable is required")
	}

	port := os.Getenv("SERVER_PORT")
	if port == "" {
		port = "8080" // Default port
	}

	host := os.Getenv("SERVER_HOST")
	if host == "" {
		host = "localhost" // Default host
	}

	supabaseURL := os.Getenv("SUPABASE_URL")
	if supabaseURL == "" {
		return nil, errors.New("SUPABASE_URL environment variable is required")
	}

	supabaseKey := os.Getenv("SUPABASE_KEY")
	if supabaseKey == "" {
		return nil, errors.New("SUPABASE_KEY environment variable is required")
	}

	return &Config{
		Model:            DefaultModel,
		OpenRouterAPIKey: apiKey,
		ServerPort:       port,
		ServerHost:       host,
		SupabaseURL:      supabaseURL,
		SupabaseKey:      supabaseKey,
	}, nil
}

// loadEnvFile attempts to load the .env file from the project root
func loadEnvFile() error {
	// Get the current working directory
	wd, err := os.Getwd()
	if err != nil {
		return err
	}

	// Try to find the .env file by walking up the directory tree
	for {
		envPath := filepath.Join(wd, ".env")
		if _, err := os.Stat(envPath); err == nil {
			return godotenv.Load(envPath)
		}

		// Get the parent directory
		parent := filepath.Dir(wd)
		if parent == wd {
			// We've reached the root directory
			break
		}
		wd = parent
	}

	// If we get here, we couldn't find the .env file
	// This is not necessarily an error, as env vars might be set through other means
	return nil
}
