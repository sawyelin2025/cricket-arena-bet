
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BadgePercent, CalendarDays, Clock, Coins, DollarSign, MapPin, TrendingUp, Trophy, Users, Zap } from "lucide-react";

export function TemplateUserDashboard() {
  // Mock data that would normally come from an API
  const [walletBalance, setWalletBalance] = useState(5000);
  
  // Example live matches data
  const liveMatches = [
    {
      matchId: "ipl-2025-m1",
      seriesName: "INDIAN PREMIER LEAGUE 2025",
      teamOne: {
        name: "PBKS",
        shortName: "PB",
        score: "245-6 (20 Ovs)",
        logo: ""
      },
      teamTwo: {
        name: "SRH",
        shortName: "SR",
        score: "9-0 (1 Ovs)",
        logo: ""
      },
      matchStatus: "Sunrisers Hyderabad need 237 runs",
      matchVenue: "Hyderabad, Rajiv Gandhi Intern",
      matchDate: "Apr 12",
      matchTime: "07:30 PM LOCAL"
    },
    {
      matchId: "psl-2025-m1",
      seriesName: "PAKISTAN SUPER LEAGUE, 2025",
      teamOne: {
        name: "KRK",
        shortName: "KR",
        score: "",
        logo: ""
      },
      teamTwo: {
        name: "MS",
        shortName: "MS",
        score: "145-2 (14.3 Ovs)",
        logo: ""
      },
      matchStatus: "Karachi Kings opt to bowl",
      matchVenue: "Karachi, N",
      matchDate: "Apr 12",
      matchTime: "08:00 PM LOCAL"
    },
    {
      matchId: "csa-2025-m1",
      seriesName: "CSA FOUR-DAY SERIES DIVISION ONE 2024-25",
      teamOne: {
        name: "TIT",
        shortName: "TI",
        score: "",
        logo: ""
      },
      teamTwo: {
        name: "LIONS",
        shortName: "LI",
        score: "160-2",
        logo: ""
      },
      matchStatus: "Day 2: Stumps",
      matchVenue: "Johannesburg, The Wanderers Stadium",
      matchDate: "Apr 10-Apr 14",
      matchTime: "10:00 AM LOCAL"
    }
  ];

  // Example popular teams data
  const popularTeams = [
    { id: "in", name: "India", logo: "" },
    { id: "af", name: "Afghanistan", logo: "" },
    { id: "ir", name: "Ireland", logo: "" },
    { id: "pk", name: "Pakistan", logo: "" },
    { id: "au", name: "Australia", logo: "" },
    { id: "sl", name: "Sri Lanka", logo: "" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            View stats, place bets and track your activity
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/templates/live">
            <Button variant="outline" className="flex items-center gap-2">
              <span>Live Updates</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <Link to="/templates/wallet">
            <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
              <Coins className="h-4 w-4" />
              <span>Add Funds</span>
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
              <span className="text-3xl font-bold">${walletBalance.toLocaleString()}</span>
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
              Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between text-center">
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
              <div>
                <p className="text-2xl font-bold">43</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">68%</p>
                <p className="text-xs text-muted-foreground">Success Rate</p>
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
                <p className="font-semibold">Welcome Bonus</p>
                <p className="text-xs text-muted-foreground">Get 100% bonus up to $1000</p>
              </div>
              <Button size="sm" variant="outline" className="text-amber-500 border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950">
                Claim
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Live Updates Section */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-500" />
                Live Updates
              </CardTitle>
              <Link to="/templates/live" className="text-sm text-blue-500 hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            {liveMatches.length > 0 ? (
              <div className="space-y-4">
                {liveMatches.map((match) => (
                  <Link key={match.matchId} to={`/templates/live`}>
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
                                    <span className="text-xs">{match.teamOne.shortName}</span>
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
                                    <span className="text-xs">{match.teamTwo.shortName}</span>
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
                <p className="text-muted-foreground">No live updates at the moment</p>
                <Link to="/templates/schedule" className="text-blue-500 hover:underline text-sm mt-2 inline-block">
                  Check upcoming events
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Links Section */}
        <Card className="h-full">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/templates/series" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                    <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">Tournament Details</p>
                    <p className="text-sm text-muted-foreground">
                      View tournament information
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/templates/teams" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-amber-100 dark:bg-amber-900 p-2 rounded-full">
                    <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium">Team Information</p>
                    <p className="text-sm text-muted-foreground">
                      View team details
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/templates/schedule" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-violet-100 dark:bg-violet-900 p-2 rounded-full">
                    <CalendarDays className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <p className="font-medium">Future Events</p>
                    <p className="text-sm text-muted-foreground">
                      View upcoming events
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
                      <p className="text-sm opacity-80">Get $500 for each friend</p>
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
                Popular Categories
              </CardTitle>
              <Link to="/templates/teams" className="text-sm text-blue-500 hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            {popularTeams.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {popularTeams.map((team) => (
                  <Link to={`/templates/teams/${team.id}`} key={team.id} className="flex flex-col items-center group">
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
                <p className="text-muted-foreground">No items found</p>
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
                Ongoing Events
              </CardTitle>
              <Link to="/templates/series" className="text-sm text-blue-500 hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground">No ongoing events found</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
