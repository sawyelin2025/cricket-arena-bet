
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
    
    const intervalId = setInterval(fetchData, 30000);
    return () => clearInterval(intervalId);
  }, []);

  const parseScore = (score: string) => {
    if (!score || score === "") return { runs: 0, wickets: 0, overs: "" };
    
    const scoreMatch = score.match(/(\d+)-(\d+)\s*\(?([\d.]*)\s*Ovs?\)?/i);
    
    if (scoreMatch) {
      return {
        runs: parseInt(scoreMatch[1], 10),
        wickets: parseInt(scoreMatch[2], 10),
        overs: scoreMatch[3]
      };
    }
    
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
            const team1Score = parseScore(match.teamOne?.score || match.team1?.score || "");
            const team2Score = parseScore(match.teamTwo?.score || match.team2?.score || "");
            
            // Handle both API response formats for team IDs
            const team1Id = match.teamOne?.id || match.team1?.id || match.teamOne?.team_id || match.team1?.team_id || "";
            const team2Id = match.teamTwo?.id || match.team2?.id || match.teamTwo?.team_id || match.team2?.team_id || "";
            
            // Normalize team names and data structure
            const team1Name = match.teamOne?.name || match.team1?.name || "";
            const team2Name = match.teamTwo?.name || match.team2?.name || "";
            const team1Logo = match.teamOne?.logo || match.team1?.logo || "";
            const team2Logo = match.teamTwo?.logo || match.team2?.logo || "";
            const team1Status = match.teamOne?.status || match.team1?.status || "";
            const team2Status = match.teamTwo?.status || match.team2?.status || "";
            
            // Use matchId from either format
            const matchId = match.matchId || match.match_id || "";
            
            return (
              <Card key={matchId} className="match-card overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-cricket-green to-cricket-blue text-white p-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium">{match.seriesName || match.series_name}</p>
                    <span className="live-indicator flex items-center">
                      <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-red-500 mr-1.5"></span>
                      Live
                    </span>
                  </div>
                  <CardTitle className="text-xl">{match.matchTitle || match.match_title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{match.matchVenue || match.venue}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-4">
                      <TeamLogo 
                        teamId={team1Id} 
                        teamName={team1Name} 
                        logo={team1Logo} 
                        size="lg"
                      />
                      <div>
                        <p className="font-semibold text-lg">{team1Name}</p>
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
                          {team1Status}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <TeamLogo 
                        teamId={team2Id} 
                        teamName={team2Name} 
                        logo={team2Logo} 
                        size="lg"
                      />
                      <div>
                        <p className="font-semibold text-lg">{team2Name}</p>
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
                          {team2Status}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="flex flex-col md:flex-row justify-between gap-2">
                    <p className="font-medium text-lg text-cricket-blue dark:text-cricket-accent">
                      {match.matchStatus || match.summary}
                    </p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>
                        {(() => {
                          try {
                            return formatDistanceToNow(new Date(match.matchDate || match.date), { addSuffix: true });
                          } catch (e) {
                            return match.matchDate || match.date;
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
