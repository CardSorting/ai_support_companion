package server

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"

	"go-openrouter-server/internal/companions"

	"github.com/gorilla/mux"
)

// companionHandlers holds handlers for companion management
type companionHandlers struct {
	service *companions.Service
}

// newCompanionHandlers creates new companion handlers
func newCompanionHandlers(service *companions.Service) *companionHandlers {
	return &companionHandlers{service: service}
}

// registerRoutes registers companion routes
func (h *companionHandlers) registerRoutes(router *mux.Router) {
	router.HandleFunc("/companions", h.handleCreateCompanion()).Methods(http.MethodPost)
	router.HandleFunc("/companions", h.handleListCompanions()).Methods(http.MethodGet)
	router.HandleFunc("/companions/{id}", h.handleGetCompanion()).Methods(http.MethodGet)
	router.HandleFunc("/companions/{id}", h.handleUpdateCompanion()).Methods(http.MethodPut)
	router.HandleFunc("/companions/{id}", h.handleDeleteCompanion()).Methods(http.MethodDelete)
}

// handleCreateCompanion handles the creation of a new companion
func (h *companionHandlers) handleCreateCompanion() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req companions.CreateCompanionRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, "invalid request body", http.StatusBadRequest)
			return
		}

		user := r.Context().Value("user").(map[string]interface{})
		userID := user["id"].(string)
		userName := user["name"].(string)
		companion := req.ToCompanion(userID, userName)
		if err := h.service.CreateCompanion(r.Context(), companion); err != nil {
			if _, ok := err.(*companions.ValidationError); ok {
				http.Error(w, err.Error(), http.StatusBadRequest)
				return
			}
			http.Error(w, "internal server error", http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"data": companion,
		})
	}
}

// handleGetCompanion handles retrieving a single companion
func (h *companionHandlers) handleGetCompanion() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := mux.Vars(r)["id"]
		companion, err := h.service.GetCompanion(r.Context(), id)
		if err != nil {
			http.Error(w, "companion not found", http.StatusNotFound)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{
			"data": companion,
		})
	}
}

// handleListCompanions handles retrieving all companions
func (h *companionHandlers) handleListCompanions() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		companions, err := h.service.ListCompanions(r.Context())
		if err != nil {
			log.Printf("Error listing companions: %v", err)
			http.Error(w, fmt.Sprintf("Error listing companions: %v", err), http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		if err := json.NewEncoder(w).Encode(map[string]interface{}{
			"data": companions,
		}); err != nil {
			log.Printf("Error encoding companions response: %v", err)
			http.Error(w, "Error encoding response", http.StatusInternalServerError)
			return
		}
	}
}

// handleUpdateCompanion handles updating an existing companion
func (h *companionHandlers) handleUpdateCompanion() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := mux.Vars(r)["id"]
		var req companions.UpdateCompanionRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, "invalid request body", http.StatusBadRequest)
			return
		}

		companion := req.ToCompanion(id)
		if err := h.service.UpdateCompanion(r.Context(), companion); err != nil {
			if _, ok := err.(*companions.ValidationError); ok {
				http.Error(w, err.Error(), http.StatusBadRequest)
				return
			}
			http.Error(w, "companion not found", http.StatusNotFound)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{
			"data": companion,
		})
	}
}

// handleDeleteCompanion handles deleting a companion
func (h *companionHandlers) handleDeleteCompanion() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := mux.Vars(r)["id"]
		if err := h.service.DeleteCompanion(r.Context(), id); err != nil {
			http.Error(w, "companion not found", http.StatusNotFound)
			return
		}

		w.WriteHeader(http.StatusNoContent)
	}
}
