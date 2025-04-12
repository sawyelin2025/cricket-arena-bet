
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardStat } from "../components/CardStat";
import { DataTable } from "../components/DataTable";
import { Users, Activity, DollarSign, CreditCard } from "lucide-react";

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your application's performance and recent activity.
        </p>
      </div>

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
    </div>
  );
}
