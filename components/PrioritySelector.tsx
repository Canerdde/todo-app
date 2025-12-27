'use client';

import { Priority } from '@/types/todo';

interface PrioritySelectorProps {
  priority: Priority;
  onChange: (priority: Priority) => void;
  compact?: boolean;
}

export default function PrioritySelector({ priority, onChange, compact = false }: PrioritySelectorProps) {
  const priorities: { 
    value: Priority; 
    label: string; 
    bgColor: string; 
    textColor: string; 
    borderColor: string;
    hoverBg: string;
    icon: string;
    description: string;
  }[] = [
    { 
      value: 'low', 
      label: 'Low', 
      bgColor: 'bg-green-50 dark:bg-green-900/20', 
      textColor: 'text-green-700 dark:text-green-400',
      borderColor: 'border-green-300 dark:border-green-700',
      hoverBg: 'hover:bg-green-100 dark:hover:bg-green-900/30',
      icon: '⬇️', 
      description: 'Low priority'
    },
    { 
      value: 'medium', 
      label: 'Medium', 
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20', 
      textColor: 'text-yellow-700 dark:text-yellow-400',
      borderColor: 'border-yellow-300 dark:border-yellow-700',
      hoverBg: 'hover:bg-yellow-100 dark:hover:bg-yellow-900/30',
      icon: '➡️', 
      description: 'Medium priority'
    },
    { 
      value: 'high', 
      label: 'High', 
      bgColor: 'bg-red-50 dark:bg-red-900/20', 
      textColor: 'text-red-700 dark:text-red-400',
      borderColor: 'border-red-300 dark:border-red-700',
      hoverBg: 'hover:bg-red-100 dark:hover:bg-red-900/30',
      icon: '⬆️', 
      description: 'High priority'
    },
  ];

  if (compact) {
    return (
      <select
        value={priority}
        onChange={(e) => onChange(e.target.value as Priority)}
        className={`text-xs px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${priorities.find(p => p.value === priority)?.bgColor} ${priorities.find(p => p.value === priority)?.textColor}`}
        onClick={(e) => e.stopPropagation()}
      >
        {priorities.map((p) => (
          <option key={p.value} value={p.value}>
            {p.icon} {p.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div className="flex gap-2">
      {priorities.map((p) => (
        <button
          key={p.value}
          type="button"
          onClick={() => onChange(p.value)}
          className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all duration-200 font-medium text-sm ${
            priority === p.value
              ? `${p.bgColor} ${p.textColor} ${p.borderColor} shadow-md scale-105`
              : `bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 ${p.hoverBg} hover:border-gray-300 dark:hover:border-gray-600 hover:scale-102`
          }`}
          title={p.description}
        >
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">{p.icon}</span>
            <span>{p.label}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

