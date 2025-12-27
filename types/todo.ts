export type Priority = 'low' | 'medium' | 'high';
export type ViewMode = 'list' | 'grid';

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  priority: Priority;
  categoryId?: string;
  dueDate?: number;
  order: number;
}

