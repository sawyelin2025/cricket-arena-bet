import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BadgePercent, CalendarDays, Clock, Coins, DollarSign, MapPin, TrendingUp, Trophy, Users, Zap } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cricketAPI, LiveMatch, Series, Team } from "@/lib/api";

export default function UserDashboard() {
  // Using the same state and functionality from the Index component
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [recentSeries, setRecentSeries] = useState<Series[]>([]);
  const [popularTeams, setPopularTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [walletBalance, setWalletBalance] = useState(5000); // Mock wallet balance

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
          <h1 className="text-3xl font-bold tracking-tight">Betting Dashboard</h1>
          <p className="text-muted-foreground">
            Place bets on cricket matches and track your winnings
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/user/live">
            <Button variant="outline" className="flex items-center gap-2">
              <span>Live Matches</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <Link to="/user/wallet">
            <Button className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white">
              <Coins className="h-4 w-4" />
              <span>Deposit Funds</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Account balance and stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-blue-600 to-violet-600 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Wallet Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col">
              <span className="text-3xl font-bold">₹{walletBalance.toLocaleString()}</span>
              <div className="flex justify-between mt-4">
                <Button size="sm" variant="outline" className="text-white border-white hover:bg-white/10">
                  <Zap className="mr-1 h-4 w-4" />
                  <span>Deposit</span>
                </Button>
                <Button size="sm" variant="outline" className="text-white border-white hover:bg-white/10">
                  <span>Withdraw</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center">
              <TrendingUp className="mr-2 h-4 w-4 text-green-500" />
              Betting Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between text-center">
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">Active Bets</p>
              </div>
              <div>
                <p className="text-2xl font-bold">43</p>
                <p className="text-xs text-muted-foreground">Total Bets</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">68%</p>
                <p className="text-xs text-muted-foreground">Win Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center">
              <BadgePercent className="mr-2 h-4 w-4 text-amber-500" />
              Special Offers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">First Deposit Bonus</p>
                <p className="text-xs text-muted-foreground">Get 100% bonus up to ₹1000</p>
              </div>
              <Button size="sm" variant="outline" className="text-amber-500 border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950">
                Claim
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Live Matches Section */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-500" />
                Live Matches
              </CardTitle>
              <Link to="/user/live" className="text-sm text-blue-500 hover:underline">View all</Link>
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
                  <Link key={match.matchId} to={`/user/live`}>
                    <Card className="hover:shadow-md transition-all border-l-4 border-amber-500 group">
                      <CardContent className="p-4">
                        <div className="flex flex-col space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{match.seriesName}</span>
                            <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse">Live</span>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 transition-transform group-hover:scale-110">
                                {match.teamOne.logo ? (
                                  <img src={match.teamOne.logo} alt={match.teamOne.name} className="w-full h-full object-contain" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                                    <span className="text-xs">{match.teamOne.name.substring(0, 2)}</span>
                                  </div>
                                )}
                              </div>
                              <div>
                                <p className="font-medium">{match.teamOne.name}</p>
                                <p className="text-sm font-mono">{match.teamOne.score}</p>
                              </div>
                            </div>
                            
                            <div className="hidden md:flex items-center gap-2">
                              <Button size="sm" className="bg-blue-100 hover:bg-blue-200 text-blue-800 dark:bg-blue-900 dark:hover:bg-blue-800 dark:text-blue-200">
                                <span className="text-xs">1.85</span>
                              </Button>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 transition-transform group-hover:scale-110">
                                {match.teamTwo.logo ? (
                                  <img src={match.teamTwo.logo} alt={match.teamTwo.name} className="w-full h-full object-contain" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                                    <span className="text-xs">{match.teamTwo.name.substring(0, 2)}</span>
                                  </div>
                                )}
                              </div>
                              <div>
                                <p className="font-medium">{match.teamTwo.name}</p>
                                <p className="text-sm font-mono">{match.teamTwo.score}</p>
                              </div>
                            </div>
                            
                            <div className="hidden md:flex items-center gap-2">
                              <Button size="sm" className="bg-blue-100 hover:bg-blue-200 text-blue-800 dark:bg-blue-900 dark:hover:bg-blue-800 dark:text-blue-200">
                                <span className="text-xs">2.10</span>
                              </Button>
                            </div>
                          </div>
                          
                          <div className="text-sm text-amber-500 font-medium">{match.matchStatus}</div>
                          
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{match.matchVenue}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{match.matchDate} {match.matchTime}</span>
                            </div>
                          </div>
                          
                          <div className="md:hidden grid grid-cols-2 gap-2">
                            <Button size="sm" className="bg-blue-100 hover:bg-blue-200 text-blue-800 dark:bg-blue-900 dark:hover:bg-blue-800 dark:text-blue-200">
                              <span className="text-xs mr-1">{match.teamOne.name}</span>
                              <span className="text-xs font-bold">1.85</span>
                            </Button>
                            <Button size="sm" className="bg-blue-100 hover:bg-blue-200 text-blue-800 dark:bg-blue-900 dark:hover:bg-blue-800 dark:text-blue-200">
                              <span className="text-xs mr-1">{match.teamTwo.name}</span>
                              <span className="text-xs font-bold">2.10</span>
                            </Button>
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
                <Link to="/user/schedule" className="text-blue-500 hover:underline text-sm mt-2 inline-block">
                  Check upcoming matches
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Links Section */}
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Betting Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/user/series" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                    <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">Tournament Bets</p>
                    <p className="text-sm text-muted-foreground">
                      Bet on series winners
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/user/teams" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-amber-100 dark:bg-amber-900 p-2 rounded-full">
                    <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium">Team Bets</p>
                    <p className="text-sm text-muted-foreground">
                      Bet on team performance
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/user/schedule" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-violet-100 dark:bg-violet-900 p-2 rounded-full">
                    <CalendarDays className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <p className="font-medium">Future Bets</p>
                    <p className="text-sm text-muted-foreground">
                      Bet on upcoming matches
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <div>
              <Card className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <DollarSign className="h-8 w-8 mb-2" />
                      <p className="font-bold text-lg">Refer & Earn</p>
                      <p className="text-sm opacity-80">Get ₹500 for each friend</p>
                    </div>
                    <Button size="sm" className="bg-white text-amber-500 hover:bg-white/90">
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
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
                <Users className="h-5 w-5 text-amber-500" />
                Popular Teams
              </CardTitle>
              <Link to="/user/teams" className="text-sm text-blue-500 hover:underline">View all</Link>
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
                        <img src={team.logo} alt={team.name} className="w-full h-full object-contain rounded-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                          <span className="text-lg font-bold">{team.name.substring(0, 2)}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-center font-medium group-hover:text-blue-500 transition-colors">{team.name}</p>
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
                <Trophy className="h-5 w-5 text-amber-500" />
                Ongoing Series
              </CardTitle>
              <Link to="/user/series" className="text-sm text-blue-500 hover:underline">View all</Link>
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
                          <div className="bg-amber-500 text-white text-xs px-2 py-1 rounded">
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
