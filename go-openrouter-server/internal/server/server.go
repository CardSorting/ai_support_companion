package server

import (
	"context"
	"fmt"
	"net/http"

	"go-openrouter-server/internal/companions"
	"go-openrouter-server/internal/config"
	"go-openrouter-server/internal/openrouter"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

// Server represents the HTTP server
type Server struct {
	router            *mux.Router
	config            *config.Config
	openRouter        openrouter.Client
	companionService  *companions.Service
	companionHandlers *companionHandlers
	httpServer        *http.Server
}

// New creates a new Server instance
func New(cfg *config.Config) (*Server, error) {
	client := openrouter.NewClient(cfg.OpenRouterAPIKey)

	// Initialize PostgreSQL store
	store, err := companions.NewPostgresStore(context.Background(), cfg.SupabaseURL, cfg)
	if err != nil {
		return nil, fmt.Errorf("failed to initialize companion store: %w", err)
	}

	// Initialize companion service
	companionService := companions.NewService(store)

	s := &Server{
		router:            mux.NewRouter(),
		config:            cfg,
		openRouter:        client,
		companionService:  companionService,
		companionHandlers: newCompanionHandlers(companionService),
	}

	s.setupRoutes()

	s.httpServer = &http.Server{
		Addr:    fmt.Sprintf("%s:%s", cfg.ServerHost, cfg.ServerPort),
		Handler: s.router,
	}

	return s, nil
}

// Start starts the HTTP server
func (s *Server) Start() error {
	return s.httpServer.ListenAndServe()
}

// Shutdown gracefully shuts down the server
func (s *Server) Shutdown(ctx context.Context) error {
	if err := s.httpServer.Shutdown(ctx); err != nil {
		return err
	}

	// Close companion service
	s.companionService.Close()
	return nil
}

// setupRoutes configures the server routes
func (s *Server) setupRoutes() {
	// Health check endpoint
	s.router.HandleFunc("/health", s.handleHealth()).Methods(http.MethodGet)

	// API routes
	api := s.router.PathPrefix("/api/v1").Subrouter()
	api.HandleFunc("/chat/completions", s.handleChatCompletions()).Methods(http.MethodPost)
	api.HandleFunc("/chat/completions/stream", s.handleStreamChatCompletions()).Methods(http.MethodPost)

	// Register companion routes
	s.companionHandlers.registerRoutes(api)

	// Add middleware
	corsMiddleware := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:5173"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type", "Authorization", "Accept"},
		AllowCredentials: true,
		Debug:            true,
	})

	s.router.Use(corsMiddleware.Handler)
	s.router.Use(s.loggingMiddleware)
	s.router.Use(s.recoveryMiddleware)
}

// loggingMiddleware logs incoming requests
func (s *Server) loggingMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Log the request
		fmt.Printf("[%s] %s %s\n", r.Method, r.URL.Path, r.RemoteAddr)
		next.ServeHTTP(w, r)
	})
}

// recoveryMiddleware recovers from panics and returns a 500 error
func (s *Server) recoveryMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			if err := recover(); err != nil {
				fmt.Printf("panic: %v\n", err)
				http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			}
		}()
		next.ServeHTTP(w, r)
	})
}

// handleHealth returns a health check handler
func (s *Server) handleHealth() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"ok"}`))
	}
}
