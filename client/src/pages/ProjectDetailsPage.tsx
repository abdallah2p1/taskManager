import { useEffect, useState } from 'react';
import { useRoute, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Trash2, Edit, Plus, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function ProjectDetailsPage() {
  const [, params] = useRoute('/projects/:id');
  const [, navigate] = useLocation();
  const projectId = params?.id ? parseInt(params.id) : null;

  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'project' | 'task'; id: number } | null>(null);

  const { data: projectData } = trpc.projects.get.useQuery(
    { id: projectId! },
    { enabled: !!projectId }
  );

  const { data: tasksData, refetch: refetchTasks } = trpc.tasks.listByProject.useQuery(
    { projectId: projectId! },
    { enabled: !!projectId }
  );

  const deleteProjectMutation = trpc.projects.delete.useMutation();
  const deleteTaskMutation = trpc.tasks.delete.useMutation();

  useEffect(() => {
    if (projectData) {
      setProject(projectData);
    }
    if (tasksData) {
      setTasks(tasksData);
    }
    if (projectData || tasksData) {
      setIsLoading(false);
    }
  }, [projectData, tasksData]);

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      if (deleteTarget.type === 'project') {
        await deleteProjectMutation.mutateAsync({ id: deleteTarget.id });
        toast.success('Project deleted successfully');
        navigate('/projects');
      } else {
        await deleteTaskMutation.mutateAsync({ id: deleteTarget.id });
        toast.success('Task deleted successfully');
        setTasks(tasks.filter((t) => t.id !== deleteTarget.id));
        refetchTasks();
      }
    } catch (error) {
      console.error(`Error deleting ${deleteTarget.type}:`, error);
      toast.error(`Failed to delete ${deleteTarget.type}. Please try again.`);
    } finally {
      setDeleteDialogOpen(false);
      setDeleteTarget(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground mb-4">Project not found</p>
          <Button onClick={() => navigate('/projects')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate('/projects')}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>

        {/* Project Details */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-3xl mb-2">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => navigate(`/projects/${project.id}/edit`)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    setDeleteTarget({ type: 'project', id: project.id });
                    setDeleteDialogOpen(true);
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-semibold">{project.status}</p>
              </div>
              {project.startDate && (
                <div>
                  <p className="text-sm text-muted-foreground">Start Date</p>
                  <p className="font-semibold">{project.startDate}</p>
                </div>
              )}
              {project.endDate && (
                <div>
                  <p className="text-sm text-muted-foreground">End Date</p>
                  <p className="font-semibold">{project.endDate}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tasks Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Tasks</h2>
            <Button
              onClick={() => navigate(`/projects/${project.id}/tasks/new`)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>

          {tasks.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground mb-4">No tasks yet</p>
                <Button
                  variant="outline"
                  onClick={() => navigate(`/projects/${project.id}/tasks/new`)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Create your first task
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <Card key={task.id}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{task.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {task.description}
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Status:</span>
                            <p className="font-semibold">{task.status}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Priority:</span>
                            <p className="font-semibold">{task.priority || 'Medium'}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Assignee:</span>
                            <p className="font-semibold">{task.assignee || 'Unassigned'}</p>
                          </div>
                          {task.deadline && (
                            <div>
                              <span className="text-muted-foreground">Deadline:</span>
                              <p className="font-semibold">{task.deadline}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/projects/${project.id}/tasks/${task.id}/edit`)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => {
                            setDeleteTarget({ type: 'task', id: task.id });
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {deleteTarget?.type === 'project' ? 'Project' : 'Task'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this {deleteTarget?.type}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
