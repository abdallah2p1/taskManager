/**
 * Mock API Service for Development and Testing
 * 
 * This service provides mock data when the backend API is unavailable.
 * Useful for frontend development, testing, and demonstrations.
 * 
 * To enable mock mode, set USE_MOCK_API to true in the environment or
 * the API will automatically fall back to mock data on network errors.
 */

import { Project } from './projectService';
import { Task } from './taskService';

// Mock data storage
let mockProjects: Project[] = [
  {
    id: 1,
    title: 'Website Redesign',
    description: 'Complete redesign of the company website with modern UI/UX',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    status: 'Active',
  },
  {
    id: 2,
    title: 'Mobile App Development',
    description: 'Build a native mobile application for iOS and Android',
    startDate: '2024-02-01',
    endDate: '2024-12-31',
    status: 'Active',
  },
  {
    id: 3,
    title: 'Database Migration',
    description: 'Migrate from legacy database to PostgreSQL',
    startDate: '2023-11-01',
    endDate: '2024-01-31',
    status: 'Completed',
  },
];

let mockTasks: Task[] = [
  {
    id: 1,
    title: 'Create wireframes',
    description: 'Design wireframes for all pages',
    assignee: 'Alice Johnson',
    status: 'Done',
    priority: 'High',
    deadline: '2024-02-15',
    projectId: 1,
  },
  {
    id: 2,
    title: 'Develop homepage',
    description: 'Build responsive homepage component',
    assignee: 'Bob Smith',
    status: 'In-Progress',
    priority: 'High',
    deadline: '2024-03-01',
    projectId: 1,
  },
  {
    id: 3,
    title: 'Setup database schema',
    description: 'Create database tables and relationships',
    assignee: 'Charlie Brown',
    status: 'To-Do',
    priority: 'High',
    deadline: '2024-02-28',
    projectId: 2,
  },
  {
    id: 4,
    title: 'API authentication',
    description: 'Implement JWT authentication',
    assignee: 'Diana Prince',
    status: 'In-Progress',
    priority: 'Medium',
    deadline: '2024-03-15',
    projectId: 2,
  },
  {
    id: 5,
    title: 'Data validation',
    description: 'Validate and clean legacy data',
    assignee: 'Eve Wilson',
    status: 'Done',
    priority: 'Medium',
    deadline: '2024-01-20',
    projectId: 3,
  },
];

let nextProjectId = 4;
let nextTaskId = 6;

/**
 * Mock Projects API
 */
export const mockProjectsApi = {
  getAllProjects: async (): Promise<Project[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return JSON.parse(JSON.stringify(mockProjects));
  },

  getProjectById: async (id: number): Promise<Project> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const project = mockProjects.find((p) => p.id === id);
    if (!project) {
      throw new Error(`Project not found with id: ${id}`);
    }
    return JSON.parse(JSON.stringify(project));
  },

  createProject: async (project: Omit<Project, 'id'>): Promise<Project> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const newProject: Project = {
      ...project,
      id: nextProjectId++,
    };
    mockProjects.push(newProject);
    return JSON.parse(JSON.stringify(newProject));
  },

  updateProject: async (id: number, project: Omit<Project, 'id'>): Promise<Project> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const index = mockProjects.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Project not found with id: ${id}`);
    }
    const updatedProject: Project = { ...project, id };
    mockProjects[index] = updatedProject;
    return JSON.parse(JSON.stringify(updatedProject));
  },

  deleteProject: async (id: number): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const index = mockProjects.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Project not found with id: ${id}`);
    }
    mockProjects.splice(index, 1);
    // Also delete associated tasks
    mockTasks = mockTasks.filter((t) => t.projectId !== id);
  },
};

/**
 * Mock Tasks API
 */
export const mockTasksApi = {
  getTasksByProjectId: async (projectId: number): Promise<Task[]> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    // Verify project exists
    const project = mockProjects.find((p) => p.id === projectId);
    if (!project) {
      throw new Error(`Project not found with id: ${projectId}`);
    }
    return JSON.parse(JSON.stringify(mockTasks.filter((t) => t.projectId === projectId)));
  },

  createTask: async (projectId: number, task: Omit<Task, 'id' | 'projectId'>): Promise<Task> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    // Verify project exists
    const project = mockProjects.find((p) => p.id === projectId);
    if (!project) {
      throw new Error(`Project not found with id: ${projectId}`);
    }
    const newTask: Task = {
      ...task,
      id: nextTaskId++,
      projectId,
    };
    mockTasks.push(newTask);
    return JSON.parse(JSON.stringify(newTask));
  },

  updateTask: async (id: number, task: Omit<Task, 'id' | 'projectId'>): Promise<Task> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const index = mockTasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Task not found with id: ${id}`);
    }
    const existingTask = mockTasks[index];
    const updatedTask: Task = { ...task, id, projectId: existingTask.projectId };
    mockTasks[index] = updatedTask;
    return JSON.parse(JSON.stringify(updatedTask));
  },

  deleteTask: async (id: number): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const index = mockTasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Task not found with id: ${id}`);
    }
    mockTasks.splice(index, 1);
  },
};

/**
 * Check if mock API should be used
 */
export const shouldUseMockApi = (): boolean => {
  // Check environment variable
  if (typeof import.meta.env.VITE_USE_MOCK_API !== 'undefined') {
    return import.meta.env.VITE_USE_MOCK_API === 'true';
  }
  // Default to false (use real API)
  return false;
};
