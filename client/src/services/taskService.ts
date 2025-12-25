import { apiClient } from '@/lib/api';
import { mockTasksApi, shouldUseMockApi } from './mockApi';

// Task type definition
export interface Task {
  id?: number;
  title: string;
  description: string;
  assignee: string;
  status: 'To-Do' | 'In-Progress' | 'Done';
  priority?: 'Low' | 'Medium' | 'High';
  deadline?: string;
  projectId?: number;
}

// Get all tasks for a project
export const getTasksByProjectId = async (projectId: number): Promise<Task[]> => {
  try {
    if (shouldUseMockApi()) {
      return await mockTasksApi.getTasksByProjectId(projectId);
    }
    const response = await apiClient.get(`/projects/${projectId}/tasks`);
    return response.data;
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockTasksApi.getTasksByProjectId(projectId);
  }
};

// Create new task for a project
export const createTask = async (projectId: number, task: Omit<Task, 'id' | 'projectId'>): Promise<Task> => {
  try {
    if (shouldUseMockApi()) {
      return await mockTasksApi.createTask(projectId, task);
    }
    const response = await apiClient.post(`/projects/${projectId}/tasks`, task);
    return response.data;
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockTasksApi.createTask(projectId, task);
  }
};

// Update existing task
export const updateTask = async (id: number, task: Omit<Task, 'id' | 'projectId'>): Promise<Task> => {
  try {
    if (shouldUseMockApi()) {
      return await mockTasksApi.updateTask(id, task);
    }
    const response = await apiClient.put(`/tasks/${id}`, task);
    return response.data;
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockTasksApi.updateTask(id, task);
  }
};

// Delete task
export const deleteTask = async (id: number): Promise<void> => {
  try {
    if (shouldUseMockApi()) {
      return await mockTasksApi.deleteTask(id);
    }
    await apiClient.delete(`/tasks/${id}`);
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockTasksApi.deleteTask(id);
  }
};
