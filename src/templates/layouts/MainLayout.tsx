
import { ReactNode } from "react";
import { TemplateNavbar } from "./Navbar";
import { TemplateSidebar } from "./Sidebar";

interface TemplateMainLayoutProps {
  children: ReactNode;
  appName?: string;
  logo?: ReactNode;
  showAdmin?: boolean;
}

export function TemplateMainLayout({ 
  children, 
  appName = "Dashboard App",
  logo,
  showAdmin = false
}: TemplateMainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <TemplateNavbar appName={appName} logo={logo} showAdmin={showAdmin} />
      <div className="flex flex-1">
        <div className="hidden md:block w-64 shrink-0">
          <TemplateSidebar appName={appName} logo={logo} showAdmin={showAdmin} />
        </div>
        <main className="flex-1">
          <div className="container py-6 px-4 md:px-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
