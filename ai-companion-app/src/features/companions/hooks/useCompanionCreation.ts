import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Companion, CreateCompanionRequest } from '../types/companion.types';
import { companionApi } from '../api/companionApi';

interface UseCompanionCreation {
  create: (data: CreateCompanionRequest) => Promise<void>;
  isLoading: boolean;
  error: Error | null;
}

export const useCompanionCreation = (): UseCompanionCreation => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const navigate = useNavigate();

  const create = useCallback(async (data: CreateCompanionRequest) => {
    setIsLoading(true);
    setError(null);

    try {
      const companion = await companionApi.createCompanion(data);
      navigate('/companions');
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create companion'));
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  return {
    create,
    isLoading,
    error,
  };
};
