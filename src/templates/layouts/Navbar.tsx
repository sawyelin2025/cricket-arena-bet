
import { Link } from "react-router-dom";
import { Menu, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { TemplateSidebar } from "./Sidebar";
import { ReactNode } from "react";

interface TemplateNavbarProps {
  appName?: string;
  logo?: ReactNode;
  showAdmin?: boolean;
  mainMenuItems?: Array<{
    label: string;
    href: string;
  }>;
  adminMenuItems?: Array<{
    label: string;
    href: string;
  }>;
}

export function TemplateNavbar({ 
  appName = "Dashboard App", 
  logo,
  showAdmin = false,
  mainMenuItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Analytics", href: "/analytics" },
    { label: "Reports", href: "/reports" },
    { label: "Settings", href: "/settings" },
  ],
  adminMenuItems = [
    { label: "Admin Dashboard", href: "/admin" },
    { label: "Users", href: "/admin/users" },
    { label: "Settings", href: "/admin/settings" },
  ]
}: TemplateNavbarProps) {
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
              <TemplateSidebar appName={appName} logo={logo} showAdmin={showAdmin} />
            </SheetContent>
          </Sheet>
          <Link to="/" className="flex items-center gap-2">
            {logo ? (
              logo
            ) : (
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                className="text-primary"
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
            )}
            <span className="font-bold text-lg">{appName}</span>
            {showAdmin && <span className="bg-primary text-primary-foreground px-2 py-0.5 text-xs rounded-full">Admin</span>}
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {showAdmin ? (
            // Admin navigation
            <>
              {adminMenuItems.map((item) => (
                <Link 
                  key={item.href}
                  to={item.href} 
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                Main Area
              </Link>
            </>
          ) : (
            // User navigation
            <>
              {mainMenuItems.map((item) => (
                <Link 
                  key={item.href}
                  to={item.href} 
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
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
