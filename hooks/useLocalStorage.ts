'use client';

import { useState, useEffect } from 'react';
import { Todo, Category, Priority } from '@/types/todo';

const STORAGE_KEY = 'todo-app-items';
const CATEGORIES_KEY = 'todo-app-categories';

export function useLocalStorage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // LocalStorage'dan verileri yükle
  useEffect(() => {
    try {
      const storedItems = localStorage.getItem(STORAGE_KEY);
      const storedCategories = localStorage.getItem(CATEGORIES_KEY);

      if (storedItems) {
        const parsedItems = JSON.parse(storedItems) as Todo[];
        // Eski veriler için migration
        const migratedItems = parsedItems.map((todo) => ({
          ...todo,
          priority: todo.priority || 'medium',
          order: todo.order ?? Date.now(),
          createdAt: todo.createdAt || Date.now(),
        }));
        setTodos(migratedItems);
      }

      if (storedCategories) {
        const parsedCategories = JSON.parse(storedCategories) as Category[];
        setCategories(parsedCategories);
      }
    } catch (error) {
      console.error('LocalStorage okuma hatası:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // LocalStorage'a kaydet
  const saveToLocalStorage = (items: Todo[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      setTodos(items);
    } catch (error) {
      console.error('LocalStorage yazma hatası:', error);
    }
  };

  const saveCategories = (cats: Category[]) => {
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(cats));
      setCategories(cats);
    } catch (error) {
      console.error('LocalStorage yazma hatası:', error);
    }
  };

  // Yeni todo ekle
  const addTodo = (text: string, priority: Priority = 'medium', categoryId?: string, dueDate?: number) => {
    if (text.trim() === '') return;

    const maxOrder = todos.length > 0 ? Math.max(...todos.map((t) => t.order)) : 0;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
      priority,
      categoryId,
      dueDate,
      order: maxOrder + 1,
    };

    const updatedTodos = [...todos, newTodo];
    saveToLocalStorage(updatedTodos);
  };

  // Todo'yu tamamlandı/tamamlanmadı olarak işaretle
  const toggleTodo = (id: string) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveToLocalStorage(updatedTodos);
  };

  // Todo'yu sil
  const deleteTodo = (id: string) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    saveToLocalStorage(updatedTodos);
  };

  // Todo'yu güncelle
  const updateTodo = (id: string, updates: Partial<Todo>) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, ...updates } : todo
    );
    saveToLocalStorage(updatedTodos);
  };

  // Todo sırasını güncelle (drag & drop için)
  const reorderTodos = (newOrder: Todo[]) => {
    const reordered = newOrder.map((todo, index) => ({
      ...todo,
      order: index + 1,
    }));
    saveToLocalStorage(reordered);
  };

  // Kategori ekle
  const addCategory = (name: string, color: string) => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name,
      color,
    };
    const updatedCategories = [...categories, newCategory];
    saveCategories(updatedCategories);
  };

  // Kategori sil
  const deleteCategory = (id: string) => {
    const updatedCategories = categories.filter((cat) => cat.id !== id);
    // Bu kategoriye ait todo'ların kategori referansını kaldır
    const updatedTodos = todos.map((todo) =>
      todo.categoryId === id ? { ...todo, categoryId: undefined } : todo
    );
    saveCategories(updatedCategories);
    saveToLocalStorage(updatedTodos);
  };

  // Tüm tamamlananları sil
  const clearCompleted = () => {
    const updatedTodos = todos.filter((todo) => !todo.completed);
    saveToLocalStorage(updatedTodos);
  };

  // Tümünü sil
  const clearAll = () => {
    saveToLocalStorage([]);
  };

  // İçe aktar
  const importData = (importedTodos: Todo[], importedCategories: Category[]) => {
    saveToLocalStorage(importedTodos);
    saveCategories(importedCategories);
  };

  return {
    todos,
    categories,
    isLoaded,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    reorderTodos,
    addCategory,
    deleteCategory,
    clearCompleted,
    clearAll,
    importData,
  };
}
