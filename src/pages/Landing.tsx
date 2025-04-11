
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BadgePercent, Coins, DollarSign, ArrowRight, Award, Calendar, CalendarDays, ChevronRight, Clock, Globe, Shield, Trophy, Users, TrendingUp, Zap, MapPin } from "lucide-react";
import { cricketAPI, LiveMatch, Series, Team } from "@/lib/api";
import TeamLogo from "@/components/TeamLogo";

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
      <header className="relative bg-gradient-to-r from-cricket-primary to-cricket-purple text-white overflow-hidden">
        {/* Background geometric shapes */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[10%] left-[5%] w-64 h-64 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-[30%] right-[15%] w-80 h-80 rounded-full bg-cricket-blue blur-3xl"></div>
          <div className="absolute top-[40%] right-[25%] w-40 h-40 rounded-full bg-cricket-accent blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg">
                <Trophy className="h-8 w-8 text-cricket-accent" />
              </div>
              <span className="font-bold text-2xl tracking-tight">Cricket Stack</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link to="/user/dashboard">
                <Button variant="outline" className="text-white border-white/30 hover:bg-white/10 backdrop-blur-md">
                  Dashboard
                </Button>
              </Link>
              <Link to="/admin">
                <Button className="bg-gradient-to-r from-cricket-accent to-amber-500 text-black font-medium hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300 pulse-button">
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="py-24 md:py-32 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cricket-blue to-cricket-purple font-extrabold">Cricket Stack</span>
              <br />
              <span className="text-white">Live Scores & Analytics</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/80 leading-relaxed">
              Real-time cricket data, expert analytics, and advanced statistics all in one place
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/user/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-cricket-accent to-amber-500 text-black font-bold hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300 pulse-button">
                  Live Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/user/live">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 backdrop-blur-md">
                  <Zap className="mr-2 h-5 w-5" />
                  Live Matches
                </Button>
              </Link>
            </div>
            
            {/* Floating cricket stats cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-20 text-center">
              <div className="glass-effect p-6 rounded-xl transform hover:scale-105 transition-all hover:shadow-xl">
                <div className="mb-3 bg-gradient-to-br from-cricket-accent to-amber-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-6 h-6 text-black" />
                </div>
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-sm text-white/70">Matches Covered</p>
              </div>
              
              <div className="glass-effect p-6 rounded-xl transform hover:scale-105 transition-all hover:shadow-xl">
                <div className="mb-3 bg-gradient-to-br from-cricket-blue to-cyan-400 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-sm text-white/70">Active Users</p>
              </div>
              
              <div className="glass-effect p-6 rounded-xl transform hover:scale-105 transition-all hover:shadow-xl">
                <div className="mb-3 bg-gradient-to-br from-purple-500 to-cricket-purple w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold">200+</p>
                <p className="text-sm text-white/70">Tournaments</p>
              </div>
              
              <div className="glass-effect p-6 rounded-xl transform hover:scale-105 transition-all hover:shadow-xl">
                <div className="mb-3 bg-gradient-to-br from-green-400 to-cricket-green w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold">99.9%</p>
                <p className="text-sm text-white/70">Accuracy Rate</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Team Logo Showcase - 3D Bubble Animation */}
        <div className="relative z-10 overflow-hidden py-8 border-t border-white/10 backdrop-blur-md bg-gradient-to-r from-cricket-primary/40 to-cricket-purple/40">
          <div className="absolute inset-0 bg-grid-white/5 bg-grid-8"></div>
          <div className="container mx-auto px-4">
            <h3 className="text-center text-xl font-semibold mb-8 text-white/90">Featured Teams</h3>
            <div 
              ref={teamLogoSliderRef}
              className="flex gap-8 overflow-x-auto no-scrollbar py-4 px-4"
            >
              {loading ? (
                Array(12).fill(0).map((_, i) => (
                  <div key={i} className="flex-shrink-0 w-20 h-20 rounded-full bg-white/10 animate-pulse"></div>
                ))
              ) : (
                popularTeams.map((team) => (
                  <div key={team.id} className="flex-shrink-0 transition-transform">
                    <div className="w-20 h-20 glass-effect rounded-full p-1 transform transition-all duration-500 hover:shadow-lg hover:shadow-white/20">
                      <TeamLogo 
                        teamId={team.id} 
                        teamName={team.name || (team as any).title || "Team"} 
                        logo={(team as any).image} 
                        size="lg" 
                        animate={true}
                      />
                    </div>
                    <p className="text-center text-white/80 text-xs mt-2 font-medium">{team.name || (team as any).title}</p>
                  </div>
                ))
              )}
            </div>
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

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text inline-block">Platform Features</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
              Cricket analytics reimagined with powerful features
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-cricket-blue to-blue-400"></div>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cricket-blue to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Live Updates</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Real-time score updates, ball-by-ball commentary, and match statistics for all cricket matches worldwide.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-cricket-purple to-purple-400"></div>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cricket-purple to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Advanced Analytics</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Deep insights into player performance, team statistics, and match predictions powered by advanced algorithms.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-cricket-accent to-amber-400"></div>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cricket-accent to-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Global Coverage</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Comprehensive coverage of all international matches, domestic leagues, and tournaments from around the world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Live & Upcoming Matches Section */}
      <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text inline-block">Live & Upcoming Matches</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
              Stay updated with the latest cricket action
            </p>
          </div>
          
          <Tabs defaultValue="live" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8 p-1 bg-muted/50 rounded-lg">
              <TabsTrigger value="live" className="rounded-md data-[state=active]:bg-gradient-to-r data-[state=active]:from-cricket-blue data-[state=active]:to-blue-500 data-[state=active]:text-white">
                <Zap className="w-4 h-4 mr-2" />
                Live Matches
              </TabsTrigger>
              <TabsTrigger value="upcoming" className="rounded-md data-[state=active]:bg-gradient-to-r data-[state=active]:from-cricket-purple data-[state=active]:to-purple-500 data-[state=active]:text-white">
                <CalendarDays className="w-4 h-4 mr-2" />
                Upcoming Series
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="live">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-muted h-32 rounded-xl" />
                    </div>
                  ))}
                </div>
              ) : liveMatches.length > 0 ? (
                <div className="space-y-4">
                  {liveMatches.map((match) => (
                    <Link to={`/user/matches/${match.matchId}`} key={match.matchId} className="block">
                      <Card className="hover:shadow-lg transition-all overflow-hidden group bg-gradient-to-r from-background to-muted/30 border border-muted">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-500 to-amber-500"></div>
                        <CardContent className="p-6">
                          <div className="flex flex-col space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium opacity-80">{match.seriesName}</span>
                              <span className="text-xs bg-gradient-to-r from-red-500 to-amber-500 text-white px-3 py-1 rounded-full animate-pulse-red">Live</span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                              <div className="flex items-center gap-4">
                                <TeamLogo 
                                  teamName={match.teamOne?.name || "Team 1"} 
                                  teamId={match.teamOne?.id} 
                                  size="md" 
                                  animate={true}
                                />
                                <div>
                                  <p className="font-bold text-lg">{match.teamOne?.name || "Team 1"}</p>
                                  <p className="text-sm font-mono font-semibold text-cricket-blue">{match.teamOne?.score || "0/0"}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-4">
                                <TeamLogo 
                                  teamName={match.teamTwo?.name || "Team 2"} 
                                  teamId={match.teamTwo?.id} 
                                  size="md" 
                                  animate={true}
                                />
                                <div>
                                  <p className="font-bold text-lg">{match.teamTwo?.name || "Team 2"}</p>
                                  <p className="text-sm font-mono font-semibold text-cricket-purple">{match.teamTwo?.score || "0/0"}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between mt-2">
                              <p className="text-sm text-amber-500 font-medium">{match.summary || match.matchStatus}</p>
                              
                              <div className="flex items-center text-xs text-muted-foreground gap-4">
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{match.matchDate}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  <span>{match.matchVenue?.split(',')[0]}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                  
                  <div className="text-center mt-8">
                    <Link to="/user/live">
                      <Button className="bg-gradient-to-r from-cricket-blue to-blue-500 hover:shadow-lg transition-all text-white gap-2">
                        View All Live Matches
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <Card className="border border-muted bg-gradient-to-r from-background to-muted/30">
                  <CardContent className="p-10 text-center">
                    <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground text-lg">No live matches at the moment</p>
                    <Link to="/user/schedule" className="text-cricket-blue hover:underline mt-2 inline-block">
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
                      <div className="bg-muted h-16 rounded-xl" />
                    </div>
                  ))}
                </div>
              ) : upcomingSeries.length > 0 ? (
                <div className="space-y-4">
                  {upcomingSeries.map((series) => (
                    <Link to={`/user/series/${series.seriesId}`} key={series.seriesId}>
                      <Card className="hover:shadow-lg transition-all bg-gradient-to-r from-background to-muted/30 border border-muted">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-bold text-lg">{series.name}</p>
                              {series.start_date && series.end_date && (
                                <p className="text-xs text-muted-foreground">
                                  {series.start_date} - {series.end_date}
                                </p>
                              )}
                            </div>
                            <div className="bg-gradient-to-r from-cricket-purple to-purple-500 text-white text-xs px-3 py-1 rounded-full">
                              {series.status}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                  
                  <div className="text-center mt-8">
                    <Link to="/user/series">
                      <Button className="bg-gradient-to-r from-cricket-purple to-purple-500 hover:shadow-lg transition-all text-white gap-2">
                        View All Series
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <Card className="border border-muted bg-gradient-to-r from-background to-muted/30">
                  <CardContent className="p-10 text-center">
                    <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground text-lg">No upcoming series found</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cricket-primary to-cricket-purple text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[20%] left-[10%] w-64 h-64 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-[10%] right-[5%] w-80 h-80 rounded-full bg-cricket-blue blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Dive Into Cricket Analytics?</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto text-white/80">
            Join thousands of cricket fans on Cricket Stack
          </p>
          <div className="flex justify-center gap-6">
            <Link to="/user/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-cricket-accent to-amber-500 text-black font-bold hover:shadow-lg transition-all pulse-button">
                <Zap className="mr-2 h-5 w-5" />
                Launch Dashboard
              </Button>
            </Link>
            <Link to="/user/teams">
              <Button size="lg" variant="outline" className="border-white/30 backdrop-blur-md text-white hover:bg-white/10">
                <Users className="mr-2 h-5 w-5" /> 
                Explore Teams
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/10 border-t border-border py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-cricket-primary to-cricket-purple p-2 rounded-lg">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl">Cricket Stack</span>
              </div>
              <p className="text-muted-foreground">
                The ultimate cricket analytics platform for fans and enthusiasts.
              </p>
              <div className="flex gap-4 mt-6">
                <Button variant="outline" size="icon" className="rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/user/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link></li>
                <li><Link to="/user/live" className="text-muted-foreground hover:text-foreground transition-colors">Live Scores</Link></li>
                <li><Link to="/user/schedule" className="text-muted-foreground hover:text-foreground transition-colors">Match Schedule</Link></li>
                <li><Link to="/user/teams" className="text-muted-foreground hover:text-foreground transition-colors">Teams</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Resources</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">API Documentation</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Subscribe</h3>
              <p className="text-muted-foreground mb-4">
                Get the latest cricket updates and features
              </p>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input type="email" placeholder="Your email" className="w-full px-4 py-2 rounded-lg bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-cricket-blue" />
                </div>
                <Button className="bg-gradient-to-r from-cricket-blue to-blue-500 text-white hover:shadow-lg transition-all">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Cricket Stack. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
