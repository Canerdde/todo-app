'use client';

export type FilterType = 'all' | 'active' | 'completed';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function TodoFilter({ currentFilter, onFilterChange }: TodoFilterProps) {
  const filters: { type: FilterType; label: string }[] = [
    { type: 'all', label: 'Tümü' },
    { type: 'active', label: 'Aktif' },
    { type: 'completed', label: 'Tamamlanan' },
  ];

  return (
    <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
      {filters.map((filter) => (
        <button
          key={filter.type}
          onClick={() => onFilterChange(filter.type)}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            currentFilter === filter.type
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

