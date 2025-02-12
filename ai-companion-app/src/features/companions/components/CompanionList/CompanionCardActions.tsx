import { useState } from 'react';
import { Button } from '../../../../components/UI/Button';
import { CompanionCardActionsProps } from './CompanionCard.types';

export function CompanionCardActions({ 
  onEdit, 
  onDelete,
  isDeleting: isLoading = false 
}: CompanionCardActionsProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }

    try {
      await onDelete();
    } finally {
      setShowConfirm(false);
    }
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  if (showConfirm) {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleCancel}
          isLoading={isLoading}
        >
          Cancel
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={handleDelete}
          isLoading={isLoading}
        >
          Confirm
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={onEdit}
      >
        Edit
      </Button>
      <Button
        variant="danger"
        size="sm"
        onClick={handleDelete}
      >
        Delete
      </Button>
    </div>
  );
}
