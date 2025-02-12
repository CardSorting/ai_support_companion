import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Companion, CompanionFilters } from '../../../types/companion.types';
import { companionService } from '../../../services/companionService';

export function useCompanionList() {
  const navigate = useNavigate();
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteInProgress, setDeleteInProgress] = useState<string | null>(null);

  const fetchCompanions = useCallback(async (filters?: CompanionFilters) => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await companionService.listCompanions(filters);
      setCompanions(data || []);
    } catch (err) {
      setCompanions([]);
      setError('Failed to load companions');
      console.error('Error fetching companions:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleEdit = useCallback((id: string) => {
    navigate(`/companions/${id}/edit`);
  }, [navigate]);

  const handleDelete = useCallback(async (id: string) => {
    try {
      setDeleteInProgress(id);
      await companionService.deleteCompanion(id);
      setCompanions(prev => prev.filter(companion => companion.id !== id));
    } catch (err) {
      setError('Failed to delete companion');
      console.error('Error deleting companion:', err);
    } finally {
      setDeleteInProgress(null);
    }
  }, []);

  useEffect(() => {
    fetchCompanions();
  }, [fetchCompanions]);

  return {
    companions,
    isLoading,
    error,
    deleteInProgress,
    handleEdit,
    handleDelete,
    refetch: fetchCompanions
  };
}
