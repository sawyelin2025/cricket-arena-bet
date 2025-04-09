
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { cricketAPI, Team } from "@/lib/api";

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const teamsData = await cricketAPI.getTeams();
        setTeams(teamsData);
      } catch (error) {
        console.error("Error fetching teams:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Cricket Teams</h1>
        <p className="text-muted-foreground">
          Browse cricket teams and view player details.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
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
          {teams.map((team) => (
            <Link to={`/teams/${team.id}`} key={team.id}>
              <Card className="match-card h-full hover:shadow-md transition-all">
                <CardContent className="p-6 flex flex-col items-center">
                  <div className="team-logo w-16 h-16 mb-4">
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
  );
}
