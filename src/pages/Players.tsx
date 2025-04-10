
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cricketAPI, Player, Team } from "@/lib/api";
import { toast } from "sonner";

export default function Players() {
  const { teamId } = useParams<{ teamId: string }>();
  const [players, setPlayers] = useState<Player[]>([]);
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!teamId) return;
      
      try {
        setLoading(true);
        const [playersData, teamsData] = await Promise.all([
          cricketAPI.getPlayers(teamId),
          cricketAPI.getTeams()
        ]);
        
        // Ensure all players have proper data and images
        const enhancedPlayers = playersData.map(player => ({
          ...player,
          // Normalize player data structure
          id: player.id || player.player_id || "",
          title: player.title || player.name || "",
          Role: player.Role || player.role || "Player",
          image: player.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(player.title || player.name || "Player")}&background=0D8ABC&color=fff&size=250`
        }));
        
        setPlayers(enhancedPlayers);
        
        const currentTeam = teamsData.find(t => t.id === teamId);
        if (currentTeam) {
          setTeam(currentTeam);
        }
      } catch (error) {
        console.error("Error fetching players:", error);
        toast.error("Failed to load players. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [teamId]);

  // Group players by role
  const groupPlayersByRole = (players: Player[]) => {
    const groups: Record<string, Player[]> = {};
    
    players.forEach(player => {
      const role = player.Role || player.role || "Unknown";
      if (!groups[role]) {
        groups[role] = [];
      }
      groups[role].push(player);
    });
    
    return Object.entries(groups);
  };

  const groupedPlayers = groupPlayersByRole(players);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/user/teams">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            {team && team.logo && (
              <img 
                src={team.logo} 
                alt={team.name} 
                className="w-8 h-8 object-contain"
              />
            )}
            {team ? team.name : 'Team'} Players
          </h1>
          <p className="text-muted-foreground">
            View player details and statistics.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6 flex flex-col items-center">
                <div className="bg-muted w-16 h-16 rounded-full mb-4" />
                <div className="bg-muted h-4 w-2/3 mb-2 rounded" />
                <div className="bg-muted h-3 w-1/2 rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : players.length > 0 ? (
        <ScrollArea className="h-[calc(100vh-200px)]">
          <div className="space-y-6 pr-4">
            {groupedPlayers.map(([role, players], groupIndex) => (
              <div key={role} className="animate-fade-in" style={{ animationDelay: `${groupIndex * 0.1}s` }}>
                <h2 className="text-xl font-semibold mb-4 text-cricket-green dark:text-cricket-accent">{role}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {players.map((player, playerIndex) => (
                    <Link 
                      to={`/user/players/${player.id || player.player_id}`} 
                      key={player.id || player.player_id || playerIndex}
                      className="animate-fade-in"
                      style={{ animationDelay: `${(groupIndex * 0.1) + (playerIndex * 0.05)}s` }}
                    >
                      <Card className="match-card h-full hover:shadow-md transition-all">
                        <CardContent className="p-4 flex flex-col items-center">
                          <Avatar className="w-20 h-20 mb-3">
                            <AvatarImage src={player.image} alt={player.title || player.name} />
                            <AvatarFallback className="bg-cricket-blue text-white text-lg">
                              {(player.title || player.name || "").split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <h3 className="font-semibold text-center">{player.title || player.name}</h3>
                          <p className="text-sm text-muted-foreground">{player.Role || player.role}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground py-8">No players found for this team.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
