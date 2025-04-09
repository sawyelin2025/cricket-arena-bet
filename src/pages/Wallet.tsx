
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wallet, 
  Plus, 
  CreditCard, 
  QrCode, 
  Copy, 
  RefreshCcw,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

export default function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [cryptoAddress] = useState("bc1q8z7f53jdkfhsdkfjhsdhflsdh85qw9asrt56");
  
  const handleAddFunds = () => {
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setBalance(prev => prev + parseFloat(amount));
      setAmount("");
      setLoading(false);
      toast.success(`Successfully added ${amount} credits`);
    }, 1500);
  };
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Address copied to clipboard");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Wallet</h1>
        <p className="text-muted-foreground">
          Manage your funds and make transactions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Wallet className="h-5 w-5 text-cricket-green" />
              Current Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{balance.toFixed(2)}</div>
            <p className="text-muted-foreground mt-1">Available Credits</p>
            
            <div className="mt-6">
              <div className="flex flex-col space-y-2">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <Button onClick={handleAddFunds} disabled={loading}>
                  {loading ? (
                    <>
                      <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
                      Processing
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Credits
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-xl">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="crypto">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="crypto">Cryptocurrency</TabsTrigger>
                <TabsTrigger value="card">Credit Card</TabsTrigger>
              </TabsList>
              
              <TabsContent value="crypto" className="space-y-4 mt-4">
                <div className="rounded-lg border p-4">
                  <h3 className="font-medium mb-2">Bitcoin (BTC)</h3>
                  
                  <div className="flex justify-center my-4">
                    <div className="bg-white p-2 rounded-lg">
                      <QrCode className="h-40 w-40" />
                    </div>
                  </div>
                  
                  <div className="flex items-center mt-4">
                    <Input
                      value={cryptoAddress}
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="ml-2"
                      onClick={() => copyToClipboard(cryptoAddress)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md text-amber-700 dark:bg-amber-950 dark:border-amber-900 dark:text-amber-300">
                    <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                    <p className="text-sm">
                      Send only BTC to this address. Transaction will be credited within 15-20 minutes after confirmation.
                    </p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="card" className="space-y-4 mt-4">
                <div className="rounded-lg border p-4">
                  <h3 className="font-medium mb-2 flex items-center">
                    <CreditCard className="h-5 w-5 mr-2 text-cricket-blue" />
                    Add New Card
                  </h3>
                  
                  <div className="space-y-4 mt-4">
                    <Input placeholder="Card Number" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="MM/YY" />
                      <Input placeholder="CVC" />
                    </div>
                    <Input placeholder="Cardholder Name" />
                    <Button className="w-full">Save Card</Button>
                  </div>
                  
                  <div className="flex items-center mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700 dark:bg-blue-950 dark:border-blue-900 dark:text-blue-300">
                    <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                    <p className="text-sm">
                      Your card information is encrypted and secure. We use industry-standard security protocols.
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>No transactions yet</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
