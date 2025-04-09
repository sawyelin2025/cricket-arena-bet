
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock, MapPin, Trophy, Users } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cricketAPI, LiveMatch, Series, Team } from "@/lib/api";

export default function UserDashboard() {
  // Using the same state and functionality from the Index component
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [recentSeries, setRecentSeries] = useState<Series[]>([]);
  const [popularTeams, setPopularTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [matchesData, seriesData, teamsData] = await Promise.all([
          cricketAPI.getLiveScores(),
          cricketAPI.getSeries(),
          cricketAPI.getTeams()
        ]);
        
        setLiveMatches(matchesData.slice(0, 3)); // Get top 3 matches
        setRecentSeries(seriesData.filter(s => s.status === "Ongoing").slice(0, 3)); // Get top 3 ongoing series
        setPopularTeams(teamsData.slice(0, 6)); // Get top 6 teams
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format match date to relative time
  const formatMatchTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      return dateString;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time cricket updates and match information
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/user/live">
            <Button variant="outline" className="flex items-center gap-2">
              <span>Live Matches</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <Link to="/user/schedule">
            <Button className="flex items-center gap-2">
              <span>Upcoming Matches</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Live Matches Section */}
        <Card className="md:col-span-2">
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
              <div className="space-y-4">
                {liveMatches.map((match) => (
                  <Link key={match.match_id} to={`/user/live`}>
                    <Card className="hover:shadow-md transition-all border-l-4 border-cricket-green">
                      <CardContent className="p-4">
                        <div className="flex flex-col space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{match.series_name}</span>
                            <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">Live</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8">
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
                              <div className="w-8 h-8">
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
                          
                          <div className="text-sm text-cricket-green font-medium">{match.summary}</div>
                          
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{match.venue}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{formatMatchTime(match.date)}</span>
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
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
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
          </CardContent>
        </Card>
      </div>

      {/* Teams and Series Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Teams Section */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <Users className="h-5 w-5 text-cricket-green" />
                Popular Teams
              </CardTitle>
              <Link to="/user/teams" className="text-sm text-cricket-blue hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-muted rounded-full w-16 h-16 mx-auto mb-2" />
                    <div className="bg-muted h-4 w-2/3 mx-auto rounded" />
                  </div>
                ))}
              </div>
            ) : popularTeams.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {popularTeams.map((team) => (
                  <Link to={`/user/teams/${team.id}`} key={team.id} className="flex flex-col items-center group">
                    <div className="w-16 h-16 mb-2 group-hover:scale-110 transition-transform">
                      {team.logo ? (
                        <img src={team.logo} alt={team.name} className="w-full h-full object-contain" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-cricket-blue text-white rounded-full">
                          <span className="text-lg font-bold">{team.name.substring(0, 2)}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-center font-medium group-hover:text-cricket-blue transition-colors">{team.name}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No teams found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Series Section */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <Trophy className="h-5 w-5 text-cricket-green" />
                Ongoing Series
              </CardTitle>
              <Link to="/user/series" className="text-sm text-cricket-blue hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-muted h-16 rounded-md" />
                  </div>
                ))}
              </div>
            ) : recentSeries.length > 0 ? (
              <div className="space-y-4">
                {recentSeries.map((series) => (
                  <Link to={`/user/series/${series.series_id}`} key={series.series_id}>
                    <Card className="hover:bg-muted/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{series.name}</p>
                            {series.start_date && series.end_date && (
                              <p className="text-xs text-muted-foreground">
                                {series.start_date} - {series.end_date}
                              </p>
                            )}
                          </div>
                          <div className="bg-cricket-green text-white text-xs px-2 py-1 rounded">
                            {series.status}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No ongoing series found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
