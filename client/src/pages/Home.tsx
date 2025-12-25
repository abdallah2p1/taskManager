import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { FolderKanban, ListTodo, Loader2, Plus } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Dashboard page showing overview of projects and tasks
 * Uses tRPC for backend API calls with database persistence
 */
export default function Home() {
  // Fetch projects and tasks data with automatic polling every 3 seconds
  const { data: projects, isLoading: isProjectsLoading } = trpc.projects.list.useQuery(undefined, {
    refetchInterval: 3000,
  });

  const { data: tasks, isLoading: isTasksLoading } = trpc.tasks.listAll.useQuery(undefined, {
    refetchInterval: 3000,
  });
  
  // Calculate total projects from the fetched data
  const totalProjects = projects?.length || 0;

  // Filter tasks to only include those belonging to existing projects
  const validProjectIds = new Set(projects?.map((p: any) => p.id) || []);
  const activeTasks = tasks?.filter((t: any) => validProjectIds.has(t.projectId)) || [];

  // Calculate task statistics dynamically
  const totalTasks = activeTasks.length;
  const tasksByStatus = {
    'To-Do': activeTasks.filter((t: any) => t.status === 'To-Do').length || 0,
    'In-Progress': activeTasks.filter((t: any) => t.status === 'In-Progress').length || 0,
    'Done': activeTasks.filter((t: any) => t.status === 'Done').length || 0,
  };

  const isLoading = isProjectsLoading || isTasksLoading;

  // Calculate stats per project
  const projectStats = projects?.map((project: any) => {
    const projectTasks = tasks?.filter((t: any) => t.projectId === project.id) || [];
    return {
      ...project,
      total: projectTasks.length,
      todo: projectTasks.filter((t: any) => t.status === 'To-Do').length,
      inProgress: projectTasks.filter((t: any) => t.status === 'In-Progress').length,
      done: projectTasks.filter((t: any) => t.status === 'Done').length,
    };
  }) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your projects and tasks
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProjects}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Active and completed projects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
              <ListTodo className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalTasks}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across all projects
              </p>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Tasks by Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-blue-600">To-Do</span>
                  <span className="text-sm font-semibold">{tasksByStatus['To-Do']}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-yellow-600">In-Progress</span>
                  <span className="text-sm font-semibold">{tasksByStatus['In-Progress']}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-green-600">Done</span>
                  <span className="text-sm font-semibold">{tasksByStatus['Done']}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Overview Breakdown */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Project Tasks Breakdown</CardTitle>
              <CardDescription>Tasks distribution per project</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projectStats.map((p: any) => (
                  <div key={p.id} className="flex flex-col space-y-2 border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{p.title}</span>
                      <span className="text-sm text-muted-foreground">{p.total} Total Tasks</span>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span className="text-xs text-muted-foreground">To-Do: {p.todo}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <span className="text-xs text-muted-foreground">In-Progress: {p.inProgress}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs text-muted-foreground">Done: {p.done}</span>
                      </div>
                    </div>
                    {/* Simple Progress Bar */}
                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden flex">
                      <div className="bg-blue-500 h-full" style={{ width: `${(p.todo/p.total)*100 || 0}%` }} />
                      <div className="bg-yellow-500 h-full" style={{ width: `${(p.inProgress/p.total)*100 || 0}%` }} />
                      <div className="bg-green-500 h-full" style={{ width: `${(p.done/p.total)*100 || 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Get started with your project management
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Link href="/projects">
              <Button variant="default">
                <FolderKanban className="mr-2 h-4 w-4" />
                View All Projects
              </Button>
            </Link>
            <Link href="/projects/new">
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Create New Project
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
