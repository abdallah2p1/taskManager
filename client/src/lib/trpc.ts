import { useEffect, useState } from "react";
import { toast } from "sonner";

// Mock Data managed as simple arrays that can be modified
const MOCK_PROJECTS = [
  {
    id: 1,
    title: "Website Redesign",
    description: "Redesign the corporate website with modern UI/UX",
    startDate: "2024-01-15",
    endDate: "2024-03-30",
    status: "Active",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Mobile App Development",
    description: "Develop a native mobile app for iOS and Android",
    startDate: "2024-02-01",
    endDate: "2024-08-15",
    status: "Planned",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Cloud Migration",
    description: "Migrate legacy infrastructure to AWS",
    startDate: "2024-04-01",
    endDate: "2024-12-31",
    status: "Planned",
    createdAt: new Date().toISOString(),
  }
];

const MOCK_TASKS = [
  {
    id: 1,
    title: "Design System",
    description: "Create a comprehensive design system",
    assignee: "Alice Smith",
    status: "Done",
    priority: "High",
    projectId: 1,
    deadline: "2024-01-20"
  },
  {
    id: 2,
    title: "Homepage Layout",
    description: "Implement the responsive homepage layout",
    assignee: "Bob Jones",
    status: "In-Progress",
    priority: "Medium",
    projectId: 1,
    deadline: "2024-02-10"
  },
  {
    id: 3,
    title: "API Integration",
    description: "Integrate with the backend API",
    assignee: "Charlie Brown",
    status: "To-Do",
    priority: "High",
    projectId: 1,
    deadline: "2024-02-28"
  }
];

// Helper to manage internal state for mock "server"
// This ensures that when we mutate data, all useQuery hooks update
const listeners: Set<() => void> = new Set();
const notify = () => listeners.forEach(l => l());

// Helper to create a fake query hook
const createMockQuery = (getData: (input: any) => any) => (input?: any, opts?: any) => {
  const [data, setData] = useState(getData(input));
  const isLoading = false; // Always false for now in mock mode

  const enabled = opts?.enabled !== false;
  const refetchInterval = opts?.refetchInterval;

  const update = () => {
    setData(getData(input));
  };

  useEffect(() => {
    if (!enabled) return;
    
    listeners.add(update);
    update(); // Initial load
    
    let interval: any;
    if (refetchInterval) {
      interval = setInterval(update, refetchInterval);
    }

    return () => {
      listeners.delete(update);
      if (interval) clearInterval(interval);
    };
  }, [enabled, JSON.stringify(input), refetchInterval]);

  return {
    data: enabled ? data : undefined,
    isLoading,
    refetch: update,
    error: null
  };
};

// Helper to create a fake mutation hook
const createMockMutation = (action: (vars: any) => void, actionName: string) => () => {
  return {
    mutate: (vars: any) => {
      action(vars);
      notify();
      toast.success(`${actionName} successful (Mock Mode)`);
    },
    mutateAsync: async (vars: any) => {
      action(vars);
      notify();
      toast.success(`${actionName} successful (Mock Mode)`);
      return Promise.resolve();
    },
    isLoading: false
  };
};

// The Mock tRPC Client with actual logic
export const trpc = {
  projects: {
    list: { 
      useQuery: createMockQuery(() => [...MOCK_PROJECTS]) 
    },
    get: { 
      useQuery: createMockQuery((input) => {
        return MOCK_PROJECTS.find(p => p.id === input?.id) || MOCK_PROJECTS[0];
      }) 
    }, 
    create: { 
      useMutation: createMockMutation((vars) => {
        const newProject = {
          id: MOCK_PROJECTS.length + 1,
          ...vars,
          createdAt: new Date().toISOString()
        };
        MOCK_PROJECTS.push(newProject);
      }, "Project creation") 
    },
    update: { 
      useMutation: createMockMutation((vars) => {
        const index = MOCK_PROJECTS.findIndex(p => p.id === vars.id);
        if (index !== -1) MOCK_PROJECTS[index] = { ...MOCK_PROJECTS[index], ...vars };
      }, "Project update") 
    },
    delete: { 
      useMutation: createMockMutation((vars) => {
        const index = MOCK_PROJECTS.findIndex(p => p.id === vars.id);
        if (index !== -1) {
          // Cascade delete: remove all tasks associated with this project
          const projectId = MOCK_PROJECTS[index].id;
          for (let i = MOCK_TASKS.length - 1; i >= 0; i--) {
            if (MOCK_TASKS[i].projectId === projectId) {
              MOCK_TASKS.splice(i, 1);
            }
          }
          MOCK_PROJECTS.splice(index, 1);
        }
      }, "Project deletion") 
    },
  },
  tasks: {
    listAll: { 
      useQuery: createMockQuery(() => [...MOCK_TASKS]) 
    },
    listByProject: { 
      useQuery: createMockQuery((input) => {
        return MOCK_TASKS.filter(t => t.projectId === input?.projectId);
      }) 
    },
    create: { 
      useMutation: createMockMutation((vars) => {
        const newTask = {
          id: MOCK_TASKS.length + 1,
          ...vars,
        };
        MOCK_TASKS.push(newTask);
      }, "Task creation") 
    },
    update: { 
      useMutation: createMockMutation((vars) => {
        const index = MOCK_TASKS.findIndex(t => t.id === vars.id);
        if (index !== -1) MOCK_TASKS[index] = { ...MOCK_TASKS[index], ...vars };
      }, "Task update") 
    },
    delete: { 
      useMutation: createMockMutation((vars) => {
        const index = MOCK_TASKS.findIndex(t => t.id === vars.id);
        if (index !== -1) MOCK_TASKS.splice(index, 1);
      }, "Task deletion") 
    },
  },
  auth: {
    me: { 
      useQuery: createMockQuery(() => ({ id: 1, name: "Demo User", role: "admin" })) 
    },
    logout: { useMutation: createMockMutation(() => {}, "Logout") }
  },
  Provider: ({ children }: any) => children
};

