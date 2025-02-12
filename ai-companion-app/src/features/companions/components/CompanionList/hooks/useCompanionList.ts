import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Companion } from '../../../types/companion.types';
import { FilterState, PaginationState } from '../../../types/filters';
import { companionService } from '../../../services/companionService';

interface UseCompanionListOptions {
  filters: FilterState;
  creatorId?: string;
}

export function useCompanionList({ filters, creatorId }: UseCompanionListOptions) {
  const navigate = useNavigate();
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: filters.page,
    totalPages: 0,
    pageSize: filters.pageSize,
    totalItems: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteInProgress, setDeleteInProgress] = useState<string | null>(null);

  const fetchCompanions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await companionService.listCompanions({
        ...filters,
        creatorId
      });
      setCompanions(result.companions);
      setPagination(result.pagination);
    } catch (err) {
      setCompanions([]);
      setError('Failed to load companions');
      console.error('Error fetching companions:', err);
    } finally {
      setIsLoading(false);
    }
  }, [filters, creatorId]);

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
    pagination,
    isLoading,
    error,
    deleteInProgress,
    handleEdit,
    handleDelete
  };
}
