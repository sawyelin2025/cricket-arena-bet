
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDistanceToNow } from "date-fns";
import { Clock, MapPin } from "lucide-react";
import { cricketAPI, LiveMatch } from "@/lib/api";
import TeamLogo from "@/components/TeamLogo";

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

  // Helper function to parse score and extract runs, wickets, overs
  const parseScore = (score: string) => {
    if (!score || score === "") return { runs: 0, wickets: 0, overs: "" };
    
    // Match patterns like "217-6 (20 Ovs)" or "68-4 (7.4 Ovs)" or similar formats
    const scoreMatch = score.match(/(\d+)-(\d+)\s*\(?([\d.]*)\s*Ovs?\)?/i);
    
    if (scoreMatch) {
      return {
        runs: parseInt(scoreMatch[1], 10),
        wickets: parseInt(scoreMatch[2], 10),
        overs: scoreMatch[3]
      };
    }
    
    // If no match, just return the original score as runs
    return { runs: score, wickets: null, overs: null };
  };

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
          {liveMatches.map((match) => {
            // Parse scores for both teams
            const team1Score = parseScore(match.team1?.score || "");
            const team2Score = parseScore(match.team2?.score || "");
            
            // Extract team IDs from names (simplified approach - in a real app you'd have proper IDs)
            const team1Id = match.team1?.id || "";
            const team2Id = match.team2?.id || "";
            
            return (
              <Card key={match.match_id} className="match-card overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium">{match.series_name}</p>
                    <span className="live-indicator flex items-center">
                      <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-red-500 mr-1.5"></span>
                      Live
                    </span>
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
                      <TeamLogo 
                        teamId={team1Id} 
                        teamName={match.team1?.name || ""} 
                        logo={match.team1?.logo} 
                        size="lg"
                      />
                      <div>
                        <p className="font-semibold text-lg">{match.team1?.name}</p>
                        {typeof team1Score.runs === "number" ? (
                          <div className="font-mono">
                            <span className="text-2xl font-bold">{team1Score.runs}</span>
                            {team1Score.wickets !== null && (
                              <span className="text-lg">/{team1Score.wickets}</span>
                            )}
                            {team1Score.overs && (
                              <span className="text-sm text-muted-foreground ml-2">
                                ({team1Score.overs} ov)
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="font-mono text-lg">{team1Score.runs}</p>
                        )}
                        <div className="text-xs mt-1 text-muted-foreground capitalize">
                          {match.team1?.status || ""}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <TeamLogo 
                        teamId={team2Id} 
                        teamName={match.team2?.name || ""} 
                        logo={match.team2?.logo} 
                        size="lg"
                      />
                      <div>
                        <p className="font-semibold text-lg">{match.team2?.name}</p>
                        {typeof team2Score.runs === "number" ? (
                          <div className="font-mono">
                            <span className="text-2xl font-bold">{team2Score.runs}</span>
                            {team2Score.wickets !== null && (
                              <span className="text-lg">/{team2Score.wickets}</span>
                            )}
                            {team2Score.overs && (
                              <span className="text-sm text-muted-foreground ml-2">
                                ({team2Score.overs} ov)
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="font-mono text-lg">{team2Score.runs}</p>
                        )}
                        <div className="text-xs mt-1 text-muted-foreground capitalize">
                          {match.team2?.status || ""}
                        </div>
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
            );
          })}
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
