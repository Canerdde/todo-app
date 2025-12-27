'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useTheme } from '@/hooks/useTheme';
import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import TodoFilter, { FilterType } from '@/components/TodoFilter';
import TodoSearch from '@/components/TodoSearch';
import StatsCard from '@/components/StatsCard';
import ThemeToggle from '@/components/ThemeToggle';
import ViewModeToggle from '@/components/ViewModeToggle';
import ImportExport from '@/components/ImportExport';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';
import CategoryManager from '@/components/CategoryManager';
import Toast from '@/components/Toast';
import { ViewMode } from '@/types/todo';
import toast from 'react-hot-toast';

export default function Home() {
  const {
    todos,
    categories,
    isLoaded,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    reorderTodos,
    addCategory,
    clearCompleted,
    clearAll,
    importData,
  } = useLocalStorage();

  const { resolvedTheme } = useTheme();
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>();
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'name'>('date');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Klavye kısayolları
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K: Focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtrelenmiş, aranmış ve sıralanmış todo'lar
  const processedTodos = useMemo(() => {
    let result = [...todos];

    // Kategori filtresi
    if (selectedCategoryId) {
      result = result.filter((todo) => todo.categoryId === selectedCategoryId);
    }

    // Arama filtresi
    if (searchQuery.trim()) {
      result = result.filter((todo) =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Durum filtresi
    switch (filter) {
      case 'active':
        result = result.filter((todo) => !todo.completed);
        break;
      case 'completed':
        result = result.filter((todo) => todo.completed);
        break;
    }

    // Sıralama
    result.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'name':
          return a.text.localeCompare(b.text);
        case 'date':
        default:
          return (b.order || b.createdAt) - (a.order || a.createdAt);
      }
    });

    return result;
  }, [todos, filter, searchQuery, selectedCategoryId, sortBy]);

  // İstatistikler
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const active = total - completed;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    const overdue = todos.filter(
      (todo) => todo.dueDate && !todo.completed && todo.dueDate < Date.now()
    ).length;

    return { total, completed, active, progress, overdue };
  }, [todos]);

  const handleAddTodo = (text: string, priority: any, categoryId?: string, dueDate?: number) => {
    addTodo(text, priority, categoryId, dueDate);
    toast.success('Task added successfully!');
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodo(id);
    toast.success('Task deleted');
  };

  const handleToggleTodo = (id: string) => {
    toggleTodo(id);
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      toast.success(todo.completed ? 'Task marked as incomplete' : 'Task completed! 🎉');
    }
  };

  const handleUpdateTodo = (id: string, updates: any) => {
    updateTodo(id, updates);
    toast.success('Task updated');
  };

  const handleClearCompleted = () => {
    if (stats.completed > 0) {
      clearCompleted();
      toast.success(`Cleared ${stats.completed} completed task(s)`);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all tasks?')) {
      clearAll();
      toast.success('All tasks cleared');
    }
  };

  const handleAddCategory = (name: string, color: string) => {
    addCategory(name, color);
    toast.success('Category created');
  };

  const handleImport = (importedTodos: any[], importedCategories: any[]) => {
    importData(importedTodos, importedCategories);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 transition-colors duration-300">
      <Toast />
      <KeyboardShortcuts />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />
            </div>
            <div className="flex items-center gap-2">
              <ImportExport todos={todos} categories={categories} onImport={handleImport} />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            📝 Todo Application
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Organize your tasks and achieve your goals
          </p>
        </header>

        {/* İstatistik Kartları */}
        {stats.total > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <StatsCard
              title="Total"
              value={stats.total}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              }
              color="text-blue-600 dark:text-blue-400"
            />
            <StatsCard
              title="Active"
              value={stats.active}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              color="text-orange-600 dark:text-orange-400"
            />
            <StatsCard
              title="Completed"
              value={stats.completed}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              color="text-green-600 dark:text-green-400"
            />
            <StatsCard
              title="Progress"
              value={`${stats.progress}%`}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              }
              color="text-purple-600 dark:text-purple-400"
            />
            {stats.overdue > 0 && (
              <StatsCard
                title="Overdue"
                value={stats.overdue}
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                }
                color="text-red-600 dark:text-red-400"
              />
            )}
          </div>
        )}

        {/* Progress Bar */}
        {stats.total > 0 && (
          <div className="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Overall Progress
                </span>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                  {stats.progress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${stats.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Ana Kart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 border border-gray-200 dark:border-gray-700">
          <TodoForm
            onAddTodo={handleAddTodo}
            categories={categories}
            onCreateCategory={handleAddCategory}
          />

          {stats.total > 0 && (
            <>
              <div className="mb-4">
                <TodoSearch
                  ref={searchInputRef}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </div>
              <div className="mb-4">
                <CategoryManager
                  categories={categories}
                  selectedCategoryId={selectedCategoryId}
                  onSelect={setSelectedCategoryId}
                  onCreate={handleAddCategory}
                />
              </div>
              <div className="mb-4 flex items-center justify-between flex-wrap gap-3">
                <TodoFilter currentFilter={filter} onFilterChange={setFilter} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="date">Sort by Date</option>
                  <option value="priority">Sort by Priority</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>
            </>
          )}

          <div className="mt-6">
            <TodoList
              todos={processedTodos}
              categories={categories}
              viewMode={viewMode}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              onUpdate={handleUpdateTodo}
              onReorder={reorderTodos}
            />
          </div>

          {/* Toplu İşlemler */}
          {stats.total > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-2 justify-center">
              {stats.completed > 0 && (
                <button
                  onClick={handleClearCompleted}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors text-sm font-medium"
                >
                  Clear Completed ({stats.completed})
                </button>
              )}
              <button
                onClick={handleClearAll}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors text-sm font-medium"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        <footer className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400 animate-in fade-in duration-1000">
          <p>Your data is safely stored in your browser's LocalStorage.</p>
          <p className="mt-2 text-xs">
            Press <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">Ctrl/Cmd + /</kbd> for keyboard shortcuts
          </p>
        </footer>
      </div>
    </div>
  );
}
