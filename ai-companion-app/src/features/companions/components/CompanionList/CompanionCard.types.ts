import { Companion } from '../../types/companion.types';

export interface CompanionCardProps {
  companion: Companion;
  onEdit: (id: string) => void;
  onDelete: (id: string) => Promise<void>;
  isDeleting?: boolean;
}

export interface CompanionCardActionsProps {
  onEdit: () => void;
  onDelete: () => Promise<void>;
  isDeleting?: boolean;
}
