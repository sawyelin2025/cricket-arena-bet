
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SearchIcon, UserCheck, CreditCard, Wallet, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminCredits() {
  const [searchQuery, setSearchQuery] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [creditAmount, setCreditAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // Mock recent transactions
  const recentCredits = [
    { id: 1, user: "John Doe", email: "john@example.com", amount: 100, timestamp: "2025-04-09T12:30:00Z", status: "Completed" },
    { id: 2, user: "Jane Smith", email: "jane@example.com", amount: 50, timestamp: "2025-04-09T10:15:00Z", status: "Completed" },
    { id: 3, user: "Bob Johnson", email: "bob@example.com", amount: 75, timestamp: "2025-04-08T15:45:00Z", status: "Completed" },
  ];

  const filteredCredits = recentCredits.filter(credit => 
    credit.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    credit.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCredit = () => {
    if (!userEmail) {
      toast.error("Please enter a user email");
      return;
    }
    
    if (!creditAmount || isNaN(parseFloat(creditAmount)) || parseFloat(creditAmount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success(`Successfully added ${creditAmount} credits to ${userEmail}`);
      setUserEmail("");
      setCreditAmount("");
    }, 1500);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Credit Management</h1>
        <p className="text-muted-foreground">
          Add credits to user accounts and view credit history
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Wallet className="h-5 w-5 text-cricket-green" />
              Add Credits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="userEmail">User Email</Label>
                <div className="flex items-center space-x-2">
                  <div className="relative flex-1">
                    <UserCheck className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="userEmail"
                      type="email"
                      placeholder="user@example.com"
                      className="pl-8"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" type="button">Verify</Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="creditAmount">Credit Amount</Label>
                <div className="relative">
                  <CreditCard className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="creditAmount"
                    type="number"
                    placeholder="100"
                    className="pl-8"
                    value={creditAmount}
                    onChange={(e) => setCreditAmount(e.target.value)}
                  />
                </div>
              </div>
              
              <Button 
                type="button" 
                className="w-full" 
                onClick={handleAddCredit}
                disabled={loading}
              >
                {loading ? "Processing..." : "Add Credits"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Credit Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="text-muted-foreground text-sm">Total Credits Issued</div>
                <div className="text-2xl font-bold">15,750</div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-muted-foreground text-sm">Users with Credits</div>
                <div className="text-2xl font-bold">842</div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-muted-foreground text-sm">Average per User</div>
                <div className="text-2xl font-bold">18.7</div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-muted-foreground text-sm">Credits This Month</div>
                <div className="text-2xl font-bold">3,250</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-xl">Recent Credit Transactions</CardTitle>
            <div className="relative">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search transactions..."
                className="w-full sm:w-64 pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Transactions</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-4">
              {filteredCredits.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredCredits.map((credit) => (
                        <TableRow key={credit.id}>
                          <TableCell className="font-medium">{credit.user}</TableCell>
                          <TableCell>{credit.email}</TableCell>
                          <TableCell>${credit.amount.toFixed(2)}</TableCell>
                          <TableCell>{formatDate(credit.timestamp)}</TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                              <span>{credit.status}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No transactions found</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="completed" className="mt-4">
              <div className="text-center py-6">
                <p className="text-muted-foreground">Completed transactions will be shown here</p>
              </div>
            </TabsContent>
            
            <TabsContent value="pending" className="mt-4">
              <div className="text-center py-6">
                <p className="text-muted-foreground">Pending transactions will be shown here</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
