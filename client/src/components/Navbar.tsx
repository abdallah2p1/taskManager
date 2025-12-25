import { Link, useLocation } from 'wouter';
import { APP_TITLE } from '@/const';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/">
            <span className="text-xl font-bold cursor-pointer hover:text-primary transition-colors">
              {APP_TITLE}
            </span>
          </Link>
          
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button 
                variant={location === '/' ? 'default' : 'ghost'}
                size="sm"
              >
                Home
              </Button>
            </Link>
            <Link href="/projects">
              <Button 
                variant={location.startsWith('/projects') ? 'default' : 'ghost'}
                size="sm"
              >
                Projects
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
