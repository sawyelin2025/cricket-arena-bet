
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDistanceToNow } from "date-fns";
import { Clock, MapPin } from "lucide-react";
import { cricketAPI, LiveMatch } from "@/lib/api";

export default function LiveScores() {
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const matches = await cricketAPI.getLiveScores();
        setLiveMatches(matches);
      } catch (error) {
        console.error("Error fetching live matches:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Set up periodic refresh (every 30 seconds)
    const intervalId = setInterval(fetchData, 30000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Live Scores</h1>
        <p className="text-muted-foreground">
          Real-time cricket match updates from around the world.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="bg-muted h-20" />
              <CardContent className="p-6">
                <div className="bg-muted h-6 w-3/4 mb-4 rounded" />
                <div className="bg-muted h-4 w-1/2 mb-2 rounded" />
                <div className="bg-muted h-4 w-2/3 rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : liveMatches.length > 0 ? (
        <div className="space-y-4">
          {liveMatches.map((match) => (
            <Card key={match.match_id} className="match-card overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-4">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium">{match.series_name}</p>
                  <span className="live-indicator">Live</span>
                </div>
                <CardTitle className="text-xl">{match.match_title}</CardTitle>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{match.venue}</span>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="team-logo w-12 h-12">
                      {match.team1.logo ? (
                        <img
                          src={match.team1.logo}
                          alt={match.team1.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-sm">{match.team1.name.substring(0, 2)}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{match.team1.name}</p>
                      <p className="font-mono text-lg">{match.team1.score}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="team-logo w-12 h-12">
                      {match.team2.logo ? (
                        <img
                          src={match.team2.logo}
                          alt={match.team2.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-sm">{match.team2.name.substring(0, 2)}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{match.team2.name}</p>
                      <p className="font-mono text-lg">{match.team2.score}</p>
                    </div>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex flex-col md:flex-row justify-between gap-2">
                  <p className="font-medium text-lg text-cricket-blue dark:text-cricket-accent">
                    {match.summary}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>
                      {(() => {
                        try {
                          return formatDistanceToNow(new Date(match.date), { addSuffix: true });
                        } catch (e) {
                          return match.date;
                        }
                      })()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground py-8">No live matches at the moment.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
