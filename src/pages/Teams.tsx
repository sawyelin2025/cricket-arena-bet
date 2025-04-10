
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { cricketAPI, Team } from "@/lib/api";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const teamsData = await cricketAPI.getTeams();
        
        // Ensure we have real data with proper images
        const enhancedTeams = teamsData.map(team => ({
          ...team,
          // Make sure every team has a logo
          logo: team.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(team.name)}&background=0D8ABC&color=fff&size=250`
        }));
        
        setTeams(enhancedTeams);
      } catch (error) {
        console.error("Error fetching teams:", error);
        toast.error("Failed to load teams. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <ScrollArea className="h-[calc(100vh-140px)]">
      <div className="space-y-6 pb-6 pr-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cricket Teams</h1>
          <p className="text-muted-foreground">
            Browse cricket teams and view player details.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6 flex flex-col items-center">
                  <div className="bg-muted w-16 h-16 rounded-full mb-4" />
                  <div className="bg-muted h-4 w-2/3 rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : teams.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {teams.map((team, index) => (
              <Link to={`/user/teams/${team.id}`} key={team.id || index} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                <Card className="match-card h-full hover:shadow-md transition-all">
                  <CardContent className="p-6 flex flex-col items-center">
                    <div className="team-logo w-16 h-16 mb-4 overflow-hidden rounded-full">
                      {team.logo ? (
                        <img
                          src={team.logo}
                          alt={team.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                          <span className="text-lg font-bold">{team.name.substring(0, 2)}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-semibold text-center">{team.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground py-8">No teams found.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </ScrollArea>
  );
}
