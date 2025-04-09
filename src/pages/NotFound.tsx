
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <h1 className="text-7xl font-bold text-cricket-green dark:text-cricket-accent mb-4">404</h1>
      <p className="text-xl mb-8 text-center">Oops! The page you're looking for is not available.</p>
      <Link to="/">
        <Button className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Go back to Dashboard</span>
        </Button>
      </Link>
    </div>
  );
}
