
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Award, Calendar, CalendarDays, ChevronRight, Clock, Cricket, Globe, Shield, Trophy, Users } from "lucide-react";
import { cricketAPI, LiveMatch, Series } from "@/lib/api";

export default function LandingPage() {
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>([]);
  const [upcomingSeries, setUpcomingSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [matchesData, seriesData] = await Promise.all([
          cricketAPI.getLiveScores(),
          cricketAPI.getSeries()
        ]);
        
        setLiveMatches(matchesData.slice(0, 2)); // Just get 2 for the landing page
        setUpcomingSeries(seriesData.filter(s => s.status === "Ongoing").slice(0, 3));
      } catch (error) {
        console.error("Error fetching landing page data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section with Navbar */}
      <header className="relative bg-gradient-to-r from-cricket-blue to-cricket-green text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <Cricket className="h-8 w-8" />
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
                <Button className="bg-white text-cricket-green hover:bg-white/90">
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="py-24 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">The Ultimate Cricket Betting Platform</h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
              Real-time scores, match predictions, and betting all in one place
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/user/dashboard">
                <Button size="lg" className="bg-white text-cricket-green hover:bg-white/90">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/user/live">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Live Matches
                </Button>
              </Link>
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
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Comprehensive Cricket Coverage</h2>
            <p className="text-muted-foreground mt-2">Everything you need in one platform</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <Globe className="w-12 h-12 mx-auto mb-4 text-cricket-green" />
                <CardTitle>Global Matches</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Coverage of all major cricket tournaments, series, and matches from around the world.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="text-center">
                <Clock className="w-12 h-12 mx-auto mb-4 text-cricket-blue" />
                <CardTitle>Real-time Updates</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Live scores, ball-by-ball commentary, and instant notifications for match events.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-cricket-accent" />
                <CardTitle>Secure Betting</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Safe and transparent betting platform with multiple payment options.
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
            <p className="text-muted-foreground mt-2">Stay updated with the latest cricket action</p>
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
                      <Card className="hover:shadow-lg transition-all border-l-4 border-cricket-green">
                        <CardContent className="p-4">
                          <div className="flex flex-col space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">{match.series_name}</span>
                              <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">Live</span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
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
                            
                            <p className="text-sm text-cricket-green font-medium">{match.summary}</p>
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
                    <Link to="/user/schedule" className="text-cricket-blue hover:underline">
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
                            <div className="bg-cricket-green text-white text-xs px-2 py-1 rounded">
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cricket-blue to-cricket-green text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Betting?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of cricket fans and start your betting journey today
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/user/dashboard">
              <Button size="lg" className="bg-white text-cricket-green hover:bg-white/90">
                Start Betting Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Cricket className="h-6 w-6 text-cricket-green" />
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
