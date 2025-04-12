
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardStat } from "../components/CardStat";
import { DataTable } from "../components/DataTable";
import { Users, Activity, DollarSign, CreditCard, ArrowRight, Coins, Clock, MapPin, Trophy, Zap, BadgePercent, TrendingUp, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function TemplateDashboard() {
  // Sample data for the dashboard
  const stats = [
    { title: "Total Users", value: "3,456", icon: <Users className="h-4 w-4 text-muted-foreground" />, trend: { value: "+12% from last month", positive: true } },
    { title: "Active Now", value: "743", icon: <Activity className="h-4 w-4 text-muted-foreground" />, trend: { value: "+7% from yesterday", positive: true } },
    { title: "Total Revenue", value: "$12,453", icon: <DollarSign className="h-4 w-4 text-muted-foreground" />, trend: { value: "+2.5% from last week", positive: true } },
    { title: "Subscriptions", value: "2,271", icon: <CreditCard className="h-4 w-4 text-muted-foreground" />, trend: { value: "-0.7% from last week", positive: false } },
  ];

  const recentTransactions = [
    { id: "T-1001", user: "John Doe", amount: "$125.00", status: "Completed", date: "2025-04-11" },
    { id: "T-1002", user: "Jane Smith", amount: "$59.99", status: "Pending", date: "2025-04-10" },
    { id: "T-1003", user: "Robert Johnson", amount: "$250.00", status: "Completed", date: "2025-04-10" },
    { id: "T-1004", user: "Emily Davis", amount: "$79.00", status: "Failed", date: "2025-04-09" },
    { id: "T-1005", user: "Michael Brown", amount: "$149.99", status: "Completed", date: "2025-04-09" },
  ];

  const transactionColumns = [
    { header: "ID", accessorKey: "id" },
    { header: "User", accessorKey: "user" },
    { header: "Amount", accessorKey: "amount" },
    { 
      header: "Status", 
      accessorKey: "status",
      cell: (item: any) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          item.status === "Completed" ? "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100" :
          item.status === "Pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100" :
          "bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100"
        }`}>
          {item.status}
        </span>
      )
    },
    { header: "Date", accessorKey: "date" }
  ];
  
  // Example live data
  const liveData = [
    {
      id: "event-1",
      title: "Product Launch",
      status: "Live Now",
      participants: 245,
      location: "Virtual Event",
      time: "07:30 PM LOCAL"
    },
    {
      id: "event-2",
      title: "Quarterly Review",
      status: "Starting Soon",
      participants: 58,
      location: "Conference Room A",
      time: "08:00 PM LOCAL"
    },
    {
      id: "event-3",
      title: "Team Meeting",
      status: "Scheduled",
      participants: 12,
      location: "Meeting Room 3",
      time: "Tomorrow, 10:00 AM"
    }
  ];
  
  // Example popular items
  const popularItems = [
    { id: "item-1", name: "Dashboard Pro", icon: "" },
    { id: "item-2", name: "Analytics Suite", icon: "" },
    { id: "item-3", name: "Marketing Tools", icon: "" },
    { id: "item-4", name: "User Management", icon: "" },
    { id: "item-5", name: "Reports Engine", icon: "" },
    { id: "item-6", name: "Dev API", icon: "" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your application's performance and recent activity.
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/templates/live">
            <Button variant="outline" className="flex items-center gap-2">
              <span>View Updates</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>

          <Link to="/templates/wallet">
            <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
              <Coins className="h-4 w-4" />
              <span>Get Started</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <CardStat 
            key={i}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>
      
      {/* Main content */}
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
            {liveData.length > 0 ? (
              <div className="space-y-4">
                {liveData.map((item) => (
                  <Link key={item.id} to={`/templates/live/${item.id}`}>
                    <Card className="hover:shadow-md transition-all border-l-4 border-amber-500 group">
                      <CardContent className="p-4">
                        <div className="flex flex-col space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{item.title}</span>
                            <span className={`text-xs ${
                              item.status === "Live Now" 
                                ? "bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse" 
                                : item.status === "Starting Soon"
                                ? "bg-yellow-500 text-white px-2 py-0.5 rounded-full"
                                : "bg-green-500 text-white px-2 py-0.5 rounded-full"
                            }`}>{item.status}</span>
                          </div>
                          
                          <div className="text-amber-500 font-medium">{item.participants} participants</div>
                          
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{item.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{item.time}</span>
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
            <Link to="/templates/reports" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                    <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">View Reports</p>
                    <p className="text-sm text-muted-foreground">
                      Access detailed analytics
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/templates/users" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-amber-100 dark:bg-amber-900 p-2 rounded-full">
                    <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium">Manage Users</p>
                    <p className="text-sm text-muted-foreground">
                      View and edit user accounts
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/templates/calendar" className="block">
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="bg-violet-100 dark:bg-violet-900 p-2 rounded-full">
                    <CalendarDays className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <p className="font-medium">Calendar</p>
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
                      <p className="font-bold text-lg">Premium Plan</p>
                      <p className="text-sm opacity-80">Upgrade for more features</p>
                    </div>
                    <Button size="sm" className="bg-white text-amber-500 hover:bg-white/90">
                      Upgrade
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>View your application's performance metrics.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Chart would be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>A list of your recent transactions.</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                data={recentTransactions}
                columns={transactionColumns}
                onRowClick={(item) => console.log("Clicked:", item)}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>Access and download your reports.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <p>No reports generated yet.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Items and Category Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Popular Items Section */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <Users className="h-5 w-5 text-amber-500" />
                Popular Categories
              </CardTitle>
              <Link to="/templates/items" className="text-sm text-blue-500 hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            {popularItems.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {popularItems.map((item) => (
                  <Link to={`/templates/items/${item.id}`} key={item.id} className="flex flex-col items-center group">
                    <div className="w-16 h-16 mb-2 group-hover:scale-110 transition-transform">
                      {item.icon ? (
                        <img src={item.icon} alt={item.name} className="w-full h-full object-contain rounded-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white rounded-full">
                          <span className="text-lg font-bold">{item.name.substring(0, 2)}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-center font-medium group-hover:text-blue-500 transition-colors">{item.name}</p>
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

        {/* Activity Section */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-amber-500" />
                Recent Activity
              </CardTitle>
              <Link to="/templates/activity" className="text-sm text-blue-500 hover:underline">View all</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground">No recent activity found</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
