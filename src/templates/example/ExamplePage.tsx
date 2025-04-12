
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
            <h1 className="text-3xl font-bold tracking-tight">Template System</h1>
            <p className="text-muted-foreground">
              Ready-to-use dashboard templates with Tailwind CSS.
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
              <CardTitle>Available Templates</CardTitle>
              <CardDescription>Browse and use our ready-made templates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link to="/templates/dashboard">
                <Card className="hover:bg-muted/50 transition-colors">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <BarChart2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Universal Dashboard</p>
                        <p className="text-sm text-muted-foreground">
                          Complete dashboard layout with stats, live updates, and more
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </CardContent>
                </Card>
              </Link>
            </CardContent>
          </Card>
          
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Documentation</CardTitle>
              <CardDescription>Learn how to use our templates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Template Documentation</p>
                    <p className="text-xs text-muted-foreground">View complete docs in /docs/templates.md</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Components Library</p>
                    <p className="text-xs text-muted-foreground">Reusable components for your application</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Customization Guide</p>
                    <p className="text-xs text-muted-foreground">Learn how to customize templates</p>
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
              <TabsTrigger value="components">Components</TabsTrigger>
              <TabsTrigger value="layouts">Layouts</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Template System Overview</CardTitle>
                  <CardDescription>A collection of reusable UI components and layouts</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our template system provides ready-to-use components and layouts that can be easily customized for different applications. Browse the available templates and components to get started quickly.</p>
                  <Button className="mt-4">
                    <Link to="/templates/dashboard" className="flex items-center gap-2">
                      View Universal Dashboard
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="components" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>UI Components</CardTitle>
                  <CardDescription>Reusable UI building blocks</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Our component library includes cards, stats, tables, and more. All components are built with Tailwind CSS and can be easily customized to match your brand.</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="layouts" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Page Layouts</CardTitle>
                  <CardDescription>Responsive layouts for different content types</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Choose from various layout options including dashboards, data tables, and more. All layouts are responsive and work well on mobile devices.</p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="usage" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Usage Instructions</CardTitle>
                  <CardDescription>How to use the template system</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>To use a template, simply import the components you need and customize them according to your requirements. See the documentation for detailed instructions.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </TemplateMainLayout>
  );
}
