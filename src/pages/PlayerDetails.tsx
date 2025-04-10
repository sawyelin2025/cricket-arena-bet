
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Award, Calendar, MapPin, Star, Activity } from "lucide-react";
import { cricketAPI, PlayerDetail } from "@/lib/api";
import { toast } from "sonner";

export default function PlayerDetails() {
  const { playerId } = useParams<{ playerId: string }>();
  const [player, setPlayer] = useState<PlayerDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayerData = async () => {
      if (!playerId) return;
      
      try {
        setLoading(true);
        const playerData = await cricketAPI.getPlayerInfo(playerId);
        
        if (playerData) {
          setPlayer(playerData);
        } else {
          // If not found, show error
          toast.error("Player not found");
        }
      } catch (error) {
        console.error("Error fetching player details:", error);
        toast.error("Failed to load player details");
      } finally {
        setLoading(false);
      }
    };

    fetchPlayerData();
  }, [playerId]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/user/teams">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mb-2" />
            <div className="h-4 bg-muted rounded w-40" />
          </div>
        </div>
        
        <Card className="animate-pulse">
          <CardContent className="p-8">
            <div className="h-40 bg-muted rounded" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/user/teams">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Player Not Found</h1>
        </div>
        
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">The player you're looking for could not be found.</p>
            <Link to="/user/teams">
              <Button className="mt-4">
                View Teams
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pr-4">
      <div className="flex items-center gap-4">
        <Link to="/user/teams">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{player.name}</h1>
          <p className="text-muted-foreground">{player.role}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardContent className="p-6 flex flex-col items-center">
            <Avatar className="w-32 h-32 mb-4">
              <AvatarImage src={player.image} alt={player.name} />
              <AvatarFallback className="bg-cricket-blue text-white text-2xl">
                {player.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <h2 className="text-2xl font-bold text-center mb-2">{player.name}</h2>
            <Badge className="mb-4">{player.role}</Badge>
            
            <div className="w-full space-y-4 mt-4">
              {player.country && (
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Country</span>
                  </div>
                  <span className="font-medium">{player.country}</span>
                </div>
              )}
              
              {player.dateOfBirth && (
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Date of Birth</span>
                  </div>
                  <span className="font-medium">{player.dateOfBirth}</span>
                </div>
              )}
              
              {player.battingStyle && (
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Batting Style</span>
                  </div>
                  <span className="font-medium">{player.battingStyle}</span>
                </div>
              )}
              
              {player.bowlingStyle && (
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Bowling Style</span>
                  </div>
                  <span className="font-medium">{player.bowlingStyle}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Career Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            {player.stats ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="bg-muted/20 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Matches</p>
                  <p className="text-2xl font-bold">{player.stats.matches || 0}</p>
                </div>
                
                <div className="bg-muted/20 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Runs</p>
                  <p className="text-2xl font-bold">{player.stats.runs || 0}</p>
                </div>
                
                <div className="bg-muted/20 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Wickets</p>
                  <p className="text-2xl font-bold">{player.stats.wickets || 0}</p>
                </div>
                
                <div className="bg-muted/20 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Highest Score</p>
                  <p className="text-2xl font-bold">{player.stats.highestScore || "-"}</p>
                </div>
                
                <div className="bg-muted/20 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Batting Average</p>
                  <p className="text-2xl font-bold">{player.stats.average || "-"}</p>
                </div>
                
                <div className="bg-muted/20 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <div className="flex justify-center items-center gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`w-4 h-4 ${star <= 4 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No statistics available for this player</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
