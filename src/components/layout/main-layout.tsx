
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";
import { MobileBottomNav } from "@/components/MobileBottomNav";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      <div className="hidden md:flex h-full w-64 flex-shrink-0">
        <Sidebar />
      </div>
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0 px-4 py-4 md:p-6">
          {children}
        </main>
        <MobileBottomNav />
      </div>
    </div>
  );
}
