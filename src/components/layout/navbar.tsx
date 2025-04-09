
import { Link, useLocation } from "react-router-dom";
import { Menu, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./sidebar";

export function Navbar() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  
  // Define the right base path based on whether we're in admin or user section
  const basePath = isAdmin ? '/admin' : '/user';

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="container flex items-center justify-between h-16 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 pr-0">
              <Sidebar />
            </SheetContent>
          </Sheet>
          <Link to="/" className="flex items-center gap-2">
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              className="text-cricket-green"
            >
              <path 
                d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M12 6V12L16 14" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-bold text-lg">Cricket Arena</span>
            {isAdmin && <span className="bg-cricket-green text-white px-2 py-0.5 text-xs rounded-full">Admin</span>}
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {isAdmin ? (
            // Admin navigation
            <>
              <Link to="/admin" className="text-sm font-medium transition-colors hover:text-primary">
                Dashboard
              </Link>
              <Link to="/admin/matches" className="text-sm font-medium transition-colors hover:text-primary">
                Matches
              </Link>
              <Link to="/admin/users" className="text-sm font-medium transition-colors hover:text-primary">
                Users
              </Link>
              <Link to="/admin/credits" className="text-sm font-medium transition-colors hover:text-primary">
                Credits
              </Link>
              <Link to="/user/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                User Area
              </Link>
            </>
          ) : (
            // User navigation
            <>
              <Link to="/user/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                Dashboard
              </Link>
              <Link to="/user/live" className="text-sm font-medium transition-colors hover:text-primary">
                Live Scores
              </Link>
              <Link to="/user/schedule" className="text-sm font-medium transition-colors hover:text-primary">
                Schedules
              </Link>
              <Link to="/user/series" className="text-sm font-medium transition-colors hover:text-primary">
                Series
              </Link>
              <Link to="/user/teams" className="text-sm font-medium transition-colors hover:text-primary">
                Teams
              </Link>
            </>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
          </Button>
          <Button size="sm" className="hidden md:flex">Sign In</Button>
        </div>
      </div>
    </header>
  );
}
