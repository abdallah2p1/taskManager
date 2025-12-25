 import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { Edit, FolderKanban, Loader2, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Link } from 'wouter';

export default function ProjectsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteProjectId, setDeleteProjectId] = useState<number | null>(null);

  // Fetch projects and tasks using tRPC
  const { data: projectsData, isLoading: isFetching, refetch } = trpc.projects.list.useQuery();
  const { data: tasksData } = trpc.tasks.listAll.useQuery();
  const deleteProjectMutation = trpc.projects.delete.useMutation();

  useEffect(() => {
    if (projectsData) {
      setProjects(projectsData);
      setIsLoading(false);
    }
  }, [projectsData]);

  const getTaskCount = (projectId: number) => {
    return tasksData?.filter((t: any) => t.projectId === projectId).length || 0;
  };

  const handleDelete = async () => {
    if (deleteProjectId === null) return;

    try {
      await deleteProjectMutation.mutateAsync({ id: deleteProjectId });
      toast.success('Project deleted successfully');
      setProjects(projects.filter((p) => p.id !== deleteProjectId));
      setDeleteDialogOpen(false);
      setDeleteProjectId(null);
      refetch();
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error('Failed to delete project');
    }
  };

  if (isFetching || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Projects</h1>
            <p className="text-muted-foreground">
              Manage your projects and tasks
            </p>
          </div>
            <div className="flex gap-2">
  <Link href="/projects/new">
    <Button>
      <Plus className="mr-2 h-4 w-4" />
      New Project
    </Button>
  </Link>
  
  <Link href="/">
    <Button>
      <FolderKanban className="mr-2 h-7 w-7" />
      Home
    </Button>
  </Link>
</div>
        </div>

        {projects.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FolderKanban className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">No projects yet</p>
              <Link href="/projects/new">
                <Button variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Create your first project
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="flex flex-col transition-all hover:shadow-md">
                <CardHeader>
                  <CardTitle className="line-clamp-2">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {project.description || 'No description'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Tasks:</span>
                      <span className="font-bold bg-primary/10 px-2 py-0.5 rounded text-primary">
                        {getTaskCount(project.id)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-semibold">{project.status}</span>
                    </div>
                    {project.startDate && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Start:</span>
                        <span>{project.startDate}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
                <div className="border-t px-6 py-4 flex gap-2">
                  <Link href={`/projects/${project.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      View
                    </Button>
                  </Link>
                  <Link href={`/projects/${project.id}/edit`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => {
                      setDeleteProjectId(project.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this project? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
