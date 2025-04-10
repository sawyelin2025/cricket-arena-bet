
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock, MapPin, Trophy, Users } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cricketAPI, LiveMatch, Series, Team } from "@/lib/api";
import { toast } from "sonner";

export default function Index() {
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [recentSeries, setRecentSeries] = useState<Series[]>([]);
  const [popularTeams, setPopularTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery("(max-width: 768px)");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [matchesData, seriesData, teamsData] = await Promise.all([
          cricketAPI.getLiveScores(),
          cricketAPI.getSeries(),
          cricketAPI.getTeams()
        ]);
        
        setLiveMatches(matchesData.slice(0, 3)); // Get top 3 matches
        setRecentSeries(seriesData.filter(s => s.status === "Ongoing").slice(0, 3)); // Get top 3 ongoing series
        setPopularTeams(teamsData.slice(0, 8)); // Get top 8 teams
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast.error("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format match time to relative time
  const formatMatchTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      return dateString;
    }
  };

  return (
    <ScrollArea className="h-[calc(100vh-64px)]">
      <div className="space-y-6 pb-6 pr-4">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-cricket-green to-cricket-blue bg-clip-text text-transparent">
              Cricket Arena
            </h1>
            <p className="text-muted-foreground">
              Real-time cricket updates and match information
            </p>
          </div>

          <div className="flex gap-2">
            <Link to="/user/live">
              <Button variant="outline" className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <span>Live Matches</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>

            <Link to="/user/schedule">
              <Button className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <span>Upcoming Matches</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Teams Carousel - Animated */}
        <div className="my-8 overflow-hidden animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-cricket-green" />
            Popular Teams
          </h3>
          
          <div className="flex space-x-6 animate-carousel">
            {loading ? (
              Array(12).fill(0).map((_, i) => (
                <div key={i} className="flex-none w-20 animate-pulse">
                  <div className="bg-muted rounded-full w-20 h-20 mb-2" />
                  <div className="bg-muted h-4 w-full mx-auto rounded" />
                </div>
              ))
            ) : popularTeams.length > 0 ? (
              [...popularTeams, ...popularTeams].map((team, index) => (
                <Link 
                  to={`/user/teams/${team.id}`} 
                  key={`${team.id}-${index}`} 
                  className="flex-none w-20 flex flex-col items-center group"
                >
                  <div className="w-20 h-20 mb-2 group-hover:scale-110 transition-transform">
                    {team.logo ? (
                      <img src={team.logo} alt={team.name} className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                        <span className="text-lg font-bold">{team.name.substring(0, 2)}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-center font-medium group-hover:text-cricket-blue transition-colors truncate w-full">
                    {team.name}
                  </p>
                </Link>
              ))
            ) : (
              <p className="text-muted-foreground">No teams found</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Live Matches Section */}
          <Card className="md:col-span-2 overflow-hidden animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Clock className="h-5 w-5 text-cricket-green" />
                  Live Matches
                </CardTitle>
                <Link to="/user/live" className="text-sm text-cricket-blue hover:underline">View all</Link>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="animate-pulse space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-muted h-32 rounded-md" />
                  ))}
                </div>
              ) : liveMatches.length > 0 ? (
                <div className="space-y-4 max-h-[420px] overflow-auto pr-2 no-scrollbar">
                  {liveMatches.map((match, idx) => (
                    <Link key={match.matchId} to={`/user/matches/${match.matchId}`}>
                      <Card className="hover:shadow-md transition-all border-l-4 border-cricket-green" style={{ animationDelay: `${0.5 + idx * 0.1}s` }}>
                        <CardContent className="p-4">
                          <div className="flex flex-col space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">{match.seriesName}</span>
                              <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse-red">Live</span>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10">
                                  {match.team1.logo ? (
                                    <img src={match.team1.logo} alt={match.team1.name} className="w-full h-full object-contain" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                                      <span className="text-xs">{match.team1.name.substring(0, 2)}</span>
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium">{match.team1.name}</p>
                                  <p className="text-sm font-mono">{match.team1.score}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10">
                                  {match.team2.logo ? (
                                    <img src={match.team2.logo} alt={match.team2.name} className="w-full h-full object-contain" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                                      <span className="text-xs">{match.team2.name.substring(0, 2)}</span>
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium">{match.team2.name}</p>
                                  <p className="text-sm font-mono">{match.team2.score}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-sm text-cricket-green font-medium">{match.matchStatus || match.summary}</div>
                            
                            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                <span>{match.venue}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{match.matchTime || formatMatchTime(match.date || "")}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No live matches at the moment</p>
                  <Link to="/user/schedule" className="text-cricket-blue hover:underline text-sm mt-2 inline-block">
                    Check upcoming matches
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Links Section */}
          <Card className="h-full overflow-hidden animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl">Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[420px] overflow-auto pr-2 no-scrollbar">
              <Link to="/user/series" className="block">
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="bg-cricket-blue/10 p-2 rounded-full">
                      <Trophy className="h-5 w-5 text-cricket-blue" />
                    </div>
                    <div>
                      <p className="font-medium">Series</p>
                      <p className="text-sm text-muted-foreground">
                        Browse cricket series
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              
              <Link to="/user/teams" className="block">
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="bg-cricket-green/10 p-2 rounded-full">
                      <Users className="h-5 w-5 text-cricket-green" />
                    </div>
                    <div>
                      <p className="font-medium">Teams</p>
                      <p className="text-sm text-muted-foreground">
                        Explore cricket teams
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              
              <Link to="/user/schedule" className="block">
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="bg-cricket-accent/10 p-2 rounded-full">
                      <CalendarDays className="h-5 w-5 text-cricket-accent" />
                    </div>
                    <div>
                      <p className="font-medium">Schedules</p>
                      <p className="text-sm text-muted-foreground">
                        View upcoming matches
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              
              {/* Series Section */}
              <div className="pt-4">
                <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-cricket-accent" />
                  Ongoing Series
                </h3>
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="bg-muted h-16 rounded-md" />
                      </div>
                    ))}
                  </div>
                ) : recentSeries.length > 0 ? (
                  <div className="space-y-3">
                    {recentSeries.map((series, idx) => (
                      <Link to={`/user/series/${series.series_id}`} key={series.series_id || idx}>
                        <Card className="hover:bg-muted/50 transition-colors">
                          <CardContent className="p-3">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-medium text-sm">{series.seriesName || series.name}</p>
                                {(series.seriesDate || (series.start_date && series.end_date)) && (
                                  <p className="text-xs text-muted-foreground">
                                    {series.seriesDate || `${series.start_date} - ${series.end_date}`}
                                  </p>
                                )}
                              </div>
                              <div className="bg-cricket-green text-white text-xs px-2 py-1 rounded">
                                {series.status || "Ongoing"}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-muted-foreground">No ongoing series found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Betting Promo Section */}
        <Card className="bg-gradient-to-r from-cricket-blue to-cricket-green text-white overflow-hidden animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Join Cricket Betting</h2>
                <p className="mb-4 opacity-90">Predict matches, win exciting prizes and compete with cricket fans worldwide!</p>
                <Button variant="secondary" className="bg-white text-cricket-blue hover:bg-white/90">
                  Start Betting
                </Button>
              </div>
              <div className="w-full md:w-1/3 hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1167&q=80" 
                  alt="Cricket Betting" 
                  className="w-full h-auto rounded-md opacity-90"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
