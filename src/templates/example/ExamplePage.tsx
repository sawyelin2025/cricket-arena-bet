
import { useState } from 'react';
import { TemplateMainLayout } from '@/templates/layouts/MainLayout';
import { CardStat } from '@/templates/components/CardStat';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, CreditCard, DollarSign, BarChart2, ArrowRight, Bell, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TemplateExamplePage() {
  const [currentTheme, setCurrentTheme] = useState('default');
  
  // Example stats
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+20.1% from last month", positive: true },
    },
    {
      title: "Subscriptions",
      value: "2,350",
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+180.1% from last month", positive: true },
    },
    {
      title: "Sales",
      value: "+12,234",
      icon: <CreditCard className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+19% from last month", positive: true },
    },
    {
      title: "Active Users",
      value: "573",
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "-2% from last month", positive: false },
    },
  ];
  
  return (
    <TemplateMainLayout
      appName={currentTheme === 'default' ? 'Template Demo' : currentTheme === 'green' ? 'Green App' : 'Minimal UI'}
      showAdmin={currentTheme === 'default'}
    >
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              A ready-to-use dashboard template with Tailwind CSS.
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={() => setCurrentTheme('default')} 
              variant={currentTheme === 'default' ? 'default' : 'outline'}
            >
              Default Theme
            </Button>
            <Button 
              onClick={() => setCurrentTheme('green')} 
              variant={currentTheme === 'green' ? 'default' : 'outline'}
              className={currentTheme === 'green' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              Green Theme
            </Button>
            <Button 
              onClick={() => setCurrentTheme('minimal')} 
              variant={currentTheme === 'minimal' ? 'default' : 'outline'}
              className={currentTheme === 'minimal' ? 'bg-zinc-800 hover:bg-zinc-900' : ''}
            >
              Minimal Theme
            </Button>
          </div>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <CardStat
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              trend={stat.trend}
            />
          ))}
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[240px] flex items-center justify-center bg-muted rounded-md">
                <BarChart2 className="h-24 w-24 text-muted-foreground opacity-30" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Recent system activities.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">New notification</p>
                    <p className="text-xs text-muted-foreground">1 minute ago</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">New user registered</p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Team meeting scheduled</p>
                    <p className="text-xs text-muted-foreground">5 hours ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Overview</CardTitle>
                  <CardDescription>Here's a summary of your application.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>This is the overview content. You can place any component or content here.</p>
                  <Button className="mt-4">
                    <Link to="/" className="flex items-center gap-2">
                      Back to Application
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="analytics" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Analytics</CardTitle>
                  <CardDescription>View detailed analytics of your application.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Analytics content goes here. Charts, graphs, and statistics can be displayed in this tab.</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reports" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Reports</CardTitle>
                  <CardDescription>Generated reports and exports.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Reports content goes here. List of reports, export options, and more.</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                  <CardDescription>Manage your application settings.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Settings content goes here. Configuration options and preferences.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </TemplateMainLayout>
  );
}
