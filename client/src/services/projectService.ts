import { apiClient } from '@/lib/api';
import { mockProjectsApi, shouldUseMockApi } from './mockApi';

// Project type definition
export interface Project {
  id?: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'Planned' | 'Active' | 'Completed';
}

// Get all projects
export const getAllProjects = async (): Promise<Project[]> => {
  try {
    if (shouldUseMockApi()) {
      return await mockProjectsApi.getAllProjects();
    }
    const response = await apiClient.get('/projects');
    return response.data;
  } catch (error) {
    // Fall back to mock API on network error
    console.warn('Backend API unavailable, using mock data');
    return await mockProjectsApi.getAllProjects();
  }
};

// Get single project by ID
export const getProjectById = async (id: number): Promise<Project> => {
  try {
    if (shouldUseMockApi()) {
      return await mockProjectsApi.getProjectById(id);
    }
    const response = await apiClient.get(`/projects/${id}`);
    return response.data;
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockProjectsApi.getProjectById(id);
  }
};

// Create new project
export const createProject = async (project: Omit<Project, 'id'>): Promise<Project> => {
  try {
    if (shouldUseMockApi()) {
      return await mockProjectsApi.createProject(project);
    }
    const response = await apiClient.post('/projects', project);
    return response.data;
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockProjectsApi.createProject(project);
  }
};

// Update existing project
export const updateProject = async (id: number, project: Omit<Project, 'id'>): Promise<Project> => {
  try {
    if (shouldUseMockApi()) {
      return await mockProjectsApi.updateProject(id, project);
    }
    const response = await apiClient.put(`/projects/${id}`, project);
    return response.data;
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockProjectsApi.updateProject(id, project);
  }
};

// Delete project
export const deleteProject = async (id: number): Promise<void> => {
  try {
    if (shouldUseMockApi()) {
      return await mockProjectsApi.deleteProject(id);
    }
    await apiClient.delete(`/projects/${id}`);
  } catch (error) {
    console.warn('Backend API unavailable, using mock data');
    return await mockProjectsApi.deleteProject(id);
  }
};
