
import { useState } from "react";
import { TemplateMainLayout } from "../layouts/MainLayout";
import { TemplateDashboard } from "../dashboard/Dashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TemplateAdminDashboard } from "../dashboard/AdminDashboard";
import { Home, Zap } from "lucide-react";

export default function ExamplePage() {
  const [activeTab, setActiveTab] = useState("user");
  
  return (
    <TemplateMainLayout 
      appName="Template Demo" 
      showAdmin={activeTab === "admin"}
      logo={
        activeTab === "admin" 
          ? <Zap className="h-5 w-5 text-primary" /> 
          : <Home className="h-5 w-5 text-primary" />
      }
    >
      <div className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Template Demo</h1>
            <TabsList>
              <TabsTrigger value="user">User Dashboard</TabsTrigger>
              <TabsTrigger value="admin">Admin Dashboard</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="user">
            <TemplateDashboard />
          </TabsContent>
          
          <TabsContent value="admin">
            <TemplateAdminDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </TemplateMainLayout>
  );
}
