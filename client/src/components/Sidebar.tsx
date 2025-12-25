import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { FolderKanban, Home as HomeIcon, LogOut, Menu, Users, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const NavLink = ({ href, label, icon: Icon }: { href: string; label: string; icon: typeof HomeIcon }) => {
    // Determine if this link is active
    const isActive = href === "/" 
      ? location === "/" 
      : location.startsWith(href);
    
    return (
      <Link href={href}>
        <Button
          variant={isActive ? "secondary" : "ghost"}
          size="sm"
          className="w-full justify-start"
          onClick={() => setOpen(false)}
        >
          <Icon className="mr-3 h-4 w-4" /> {label}
        </Button>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile hamburger */}
      <Button variant="ghost" size="icon" className="lg:hidden absolute top-3 left-3 z-20" onClick={() => setOpen(true)}>
        <Menu />
      </Button>

      {/* Overlay */}
      {open && <div className="fixed inset-0 bg-black/50 z-10 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-20 w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col gap-2 p-4 transition-transform",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg font-bold">PM Tool</span>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(false)}>
            <X />
          </Button>
        </div>

        <NavLink href="/" label="Home" icon={HomeIcon} />
        <NavLink href="/projects" label="Projects" icon={FolderKanban} />
        <NavLink href="/teams" label="Teams" icon={Users} />

        {isAuthenticated && (
          <Button variant="ghost" size="sm" className="mt-auto justify-start" onClick={logout}>
            <LogOut className="mr-3 h-4 w-4" /> Logout
          </Button>
        )}
      </aside>
    </>
  );
}
