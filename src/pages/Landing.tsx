
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BadgePercent, Coins, DollarSign, ArrowRight, Award, Calendar, CalendarDays, ChevronRight, Clock, Globe, Shield, Trophy, Users, TrendingUp, Zap } from "lucide-react";
import { cricketAPI, LiveMatch, Series, Team } from "@/lib/api";

export default function LandingPage() {
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [upcomingSeries, setUpcomingSeries] = useState<Series[]>([]);
  const [popularTeams, setPopularTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Ref for the team logo slider
  const teamLogoSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [matchesData, seriesData, teamsData] = await Promise.all([
          cricketAPI.getLiveScores(),
          cricketAPI.getSeries(),
          cricketAPI.getTeams()
        ]);
        
        setLiveMatches(matchesData.slice(0, 2)); // Just get 2 for the landing page
        setUpcomingSeries(seriesData.filter(s => s.status === "Ongoing").slice(0, 3));
        setPopularTeams(teamsData);
      } catch (error) {
        console.error("Error fetching landing page data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Auto-scrolling for team logos
    const interval = setInterval(() => {
      if (teamLogoSliderRef.current) {
        const scrollAmount = 2;
        teamLogoSliderRef.current.scrollLeft += scrollAmount;
        
        // Reset when reaching the end
        if (teamLogoSliderRef.current.scrollLeft >= 
            (teamLogoSliderRef.current.scrollWidth - teamLogoSliderRef.current.clientWidth)) {
          teamLogoSliderRef.current.scrollLeft = 0;
        }
      }
    }, 30);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section with Navbar */}
      <header className="relative bg-gradient-to-r from-blue-600 to-violet-600 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-8 w-8" />
              <span className="font-bold text-xl">Cricket Arena</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link to="/user/dashboard">
                <Button variant="outline" className="text-white border-white hover:bg-white/10">
                  Dashboard
                </Button>
              </Link>
              <Link to="/admin">
                <Button className="bg-white text-violet-600 hover:bg-white/90">
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="py-20 md:py-24 text-center relative z-10">
            <div className="absolute inset-0 bg-blue-600 opacity-10 animate-pulse"></div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Bet Smarter<span className="text-amber-400">.</span> Win Bigger<span className="text-amber-400">.</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
              Real-time cricket odds, expert predictions, and secure betting all in one place
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/user/dashboard">
                <Button size="lg" className="bg-amber-500 hover:bg-amber-400 text-black font-bold hover:scale-105 transition-transform">
                  Place Your Bet
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/user/live">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Live Matches
                </Button>
              </Link>
            </div>
            
            {/* Betting stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16 text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <div className="text-amber-400 mb-2">
                  <Zap className="w-6 h-6 mx-auto" />
                </div>
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-sm opacity-80">Daily Bets</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <div className="text-amber-400 mb-2">
                  <Users className="w-6 h-6 mx-auto" />
                </div>
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-sm opacity-80">Active Users</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <div className="text-amber-400 mb-2">
                  <Coins className="w-6 h-6 mx-auto" />
                </div>
                <p className="text-3xl font-bold">₹25M+</p>
                <p className="text-sm opacity-80">Paid Winnings</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <div className="text-amber-400 mb-2">
                  <BadgePercent className="w-6 h-6 mx-auto" />
                </div>
                <p className="text-3xl font-bold">97%</p>
                <p className="text-sm opacity-80">Payout Rate</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Team Logo Slider - Animated */}
        <div className="bg-white/5 backdrop-blur-sm overflow-hidden py-4 mt-6 border-t border-white/10">
          <div 
            ref={teamLogoSliderRef}
            className="flex gap-8 overflow-x-auto no-scrollbar transition-all duration-300 ease-linear"
            style={{ width: "200%" }}
          >
            {loading ? (
              Array(12).fill(0).map((_, i) => (
                <div key={i} className="w-16 h-16 rounded-full bg-white/10 flex-shrink-0"></div>
              ))
            ) : (
              <>
                {popularTeams.map((team) => (
                  <div key={team.id} className="flex-shrink-0">
                    <div className="w-16 h-16 bg-white/30 rounded-full p-2">
                      {team.logo ? (
                        <img src={team.logo} alt={team.name} className="w-full h-full object-contain rounded-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                          <span className="text-lg font-bold">{team.name.substring(0, 2)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {/* Duplicate for continuous scrolling */}
                {popularTeams.map((team) => (
                  <div key={`dup-${team.id}`} className="flex-shrink-0">
                    <div className="w-16 h-16 bg-white/30 rounded-full p-2">
                      {team.logo ? (
                        <img src={team.logo} alt={team.name} className="w-full h-full object-contain rounded-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                          <span className="text-lg font-bold">{team.name.substring(0, 2)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
        
        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
            <path 
              fill="white" 
              d="M0,64L60,80C120,96,240,128,360,128C480,128,600,96,720,80C840,64,960,64,1080,69.3C1200,75,1320,85,1380,90.7L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              className="fill-background dark:fill-background"
            ></path>
          </svg>
        </div>
      </header>

      {/* Betting Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Why Bet With Us</h2>
            <p className="text-muted-foreground mt-2">Cricket betting reimagined for fans</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-t-4 border-amber-500 hover:shadow-lg transition-all">
              <CardHeader className="text-center">
                <DollarSign className="w-12 h-12 mx-auto mb-4 text-amber-500" />
                <CardTitle>Best Odds</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Competitive betting odds across all cricket matches and tournaments to maximize your winnings.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-t-4 border-blue-500 hover:shadow-lg transition-all">
              <CardHeader className="text-center">
                <Clock className="w-12 h-12 mx-auto mb-4 text-blue-500" />
                <CardTitle>Live Betting</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Place bets during live matches with real-time odds updates and instant bet settlement.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-t-4 border-violet-500 hover:shadow-lg transition-all">
              <CardHeader className="text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-violet-500" />
                <CardTitle>Secure Platform</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Safe and transparent betting platform with multiple payment options and instant withdrawals.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Live & Upcoming Matches Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Live & Upcoming Matches</h2>
            <p className="text-muted-foreground mt-2">Place your bets on the hottest cricket action</p>
          </div>
          
          <Tabs defaultValue="live" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="live">Live Matches</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming Series</TabsTrigger>
            </TabsList>
            
            <TabsContent value="live">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-muted h-32 rounded-md" />
                    </div>
                  ))}
                </div>
              ) : liveMatches.length > 0 ? (
                <div className="space-y-4">
                  {liveMatches.map((match) => (
                    <Link to="/user/live" key={match.match_id} className="block">
                      <Card className="hover:shadow-lg transition-all border-l-4 border-amber-500 overflow-hidden group">
                        <CardContent className="p-4">
                          <div className="flex flex-col space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">{match.series_name}</span>
                              <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse">Live</span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 transition-transform group-hover:scale-110">
                                  {match.team1.logo ? (
                                    <img src={match.team1.logo} alt={match.team1.name} className="w-full h-full object-contain" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                                      <span className="text-xs">{match.team1.name.substring(0, 2)}</span>
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium">{match.team1.name}</p>
                                  <p className="text-sm font-mono">{match.team1.score}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 transition-transform group-hover:scale-110">
                                  {match.team2.logo ? (
                                    <img src={match.team2.logo} alt={match.team2.name} className="w-full h-full object-contain" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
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
                            
                            {/* Betting odds */}
                            <div className="grid grid-cols-3 gap-2 mt-2">
                              <Button variant="outline" size="sm" className="group-hover:bg-blue-50 dark:group-hover:bg-blue-950">
                                <span className="text-xs">Team 1</span>
                                <span className="ml-auto text-xs font-bold text-green-600">1.85</span>
                              </Button>
                              <Button variant="outline" size="sm" className="group-hover:bg-blue-50 dark:group-hover:bg-blue-950">
                                <span className="text-xs">Draw</span>
                                <span className="ml-auto text-xs font-bold text-amber-600">3.50</span>
                              </Button>
                              <Button variant="outline" size="sm" className="group-hover:bg-blue-50 dark:group-hover:bg-blue-950">
                                <span className="text-xs">Team 2</span>
                                <span className="ml-auto text-xs font-bold text-blue-600">2.10</span>
                              </Button>
                            </div>
                            
                            <p className="text-sm text-amber-500 font-medium">{match.summary}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                  
                  <div className="text-center mt-6">
                    <Link to="/user/live">
                      <Button variant="outline" className="gap-2">
                        View All Live Matches
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground py-8">No live matches at the moment</p>
                    <Link to="/user/schedule" className="text-blue-500 hover:underline">
                      Check upcoming matches
                    </Link>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="upcoming">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-muted h-16 rounded-md" />
                    </div>
                  ))}
                </div>
              ) : upcomingSeries.length > 0 ? (
                <div className="space-y-4">
                  {upcomingSeries.map((series) => (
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
                  
                  <div className="text-center mt-6">
                    <Link to="/user/series">
                      <Button variant="outline" className="gap-2">
                        View All Series
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground py-8">No upcoming series found</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Betting Types Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Multiple Ways to Win</h2>
            <p className="text-muted-foreground mt-2">Diverse betting options for every cricket fan</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-md transition-all">
              <CardContent className="pt-6">
                <TrendingUp className="w-10 h-10 mx-auto mb-4 text-blue-500" />
                <h3 className="font-bold mb-2">Match Winner</h3>
                <p className="text-sm text-muted-foreground">Bet on which team will win the match</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-md transition-all">
              <CardContent className="pt-6">
                <Users className="w-10 h-10 mx-auto mb-4 text-violet-500" />
                <h3 className="font-bold mb-2">Top Batsman</h3>
                <p className="text-sm text-muted-foreground">Predict the highest scoring batsman</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-md transition-all">
              <CardContent className="pt-6">
                <Award className="w-10 h-10 mx-auto mb-4 text-amber-500" />
                <h3 className="font-bold mb-2">Tournament Winner</h3>
                <p className="text-sm text-muted-foreground">Bet on the overall tournament winner</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-md transition-all">
              <CardContent className="pt-6">
                <Zap className="w-10 h-10 mx-auto mb-4 text-red-500" />
                <h3 className="font-bold mb-2">Live Betting</h3>
                <p className="text-sm text-muted-foreground">Bet during the game with dynamic odds</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-violet-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Betting?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of cricket fans and start your betting journey today
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/user/dashboard">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-400 text-black font-bold">
                Start Betting Now
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-amber-400" />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>Instant Withdrawals</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-amber-400" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="h-6 w-6 text-amber-500" />
                <span className="font-bold text-lg">Cricket Arena</span>
              </div>
              <p className="text-muted-foreground">
                The ultimate platform for cricket fans and bettors alike.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/user/dashboard" className="text-muted-foreground hover:text-foreground">Dashboard</Link></li>
                <li><Link to="/user/live" className="text-muted-foreground hover:text-foreground">Live Scores</Link></li>
                <li><Link to="/user/schedule" className="text-muted-foreground hover:text-foreground">Schedules</Link></li>
                <li><Link to="/user/teams" className="text-muted-foreground hover:text-foreground">Teams</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">FAQ</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Connect With Us</h3>
              <p className="text-muted-foreground mb-4">
                Stay updated with the latest features and cricket news
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </Button>
                <Button variant="outline" size="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </Button>
                <Button variant="outline" size="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Cricket Arena. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
