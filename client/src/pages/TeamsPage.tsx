import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Plus, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Team {
  id: string;
  name: string;
}

const LS_TEAMS_KEY = "pm_teams";

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>(() => {
    const raw = localStorage.getItem(LS_TEAMS_KEY);
    return raw ? (JSON.parse(raw) as Team[]) : [];
  });
  const [open, setOpen] = useState(false);
  const [teamName, setTeamName] = useState("");

  useEffect(() => {
    localStorage.setItem(LS_TEAMS_KEY, JSON.stringify(teams));
  }, [teams]);

  const addTeam = () => {
    if (!teamName.trim()) return;
    setTeams([...teams, { id: crypto.randomUUID(), name: teamName.trim() }]);
    setTeamName("");
    setOpen(false);
    toast.success("Team added");
  };

  const deleteTeam = (id: string) => {
    setTeams(teams.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Teams</h1>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" /> New Team
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create a new team</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Team name"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                />
                <Button onClick={addTeam} className="w-full">
                  Create
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {teams.length === 0 ? (
          <p className="text-muted-foreground">No teams yet. Create one.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {teams.map((team) => (
              <Card key={team.id} className="group relative overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{team.name}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 flex justify-end">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => deleteTeam(team.id)}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
