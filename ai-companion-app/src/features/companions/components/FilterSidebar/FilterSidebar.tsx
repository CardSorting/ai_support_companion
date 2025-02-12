import { memo } from 'react';
import { COMPANION_CATEGORIES, FilterState } from '../../types/filters';

interface FilterSidebarProps {
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
}

export const FilterSidebar = memo(function FilterSidebar({
  selectedCategories,
  onCategoryToggle
}: FilterSidebarProps) {
  return (
    <aside className="w-64 flex-shrink-0 p-6 border-r border-gray-200">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
        
        <div className="space-y-2">
          {COMPANION_CATEGORIES.map((category) => (
            <label
              key={category}
              className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => onCategoryToggle(category)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium">{category}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
});
