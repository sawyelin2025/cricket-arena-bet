import { TemplateMainLayout } from '@/templates/layouts/MainLayout';
import { TemplateDashboard } from '@/templates/dashboard/Dashboard';
import { useState, useEffect } from 'react';
import { ThemeConfig, defaultTheme, greenTheme, minimalTheme, blueTheme, purpleTheme, amberTheme, roseTheme } from '@/templates/theme/ThemeConfig';

// Additional theme schemes
const blueTheme: ThemeConfig = {
  primaryColor: "blue",
  secondaryColor: "indigo",
  accentColor: "sky",
  
  appName: "Blue Dashboard",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};

const purpleTheme: ThemeConfig = {
  primaryColor: "purple",
  secondaryColor: "slate",
  accentColor: "violet",
  
  appName: "Purple Dashboard",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};

const amberTheme: ThemeConfig = {
  primaryColor: "amber",
  secondaryColor: "orange",
  accentColor: "yellow",
  
  appName: "Amber Dashboard",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};

const roseTheme: ThemeConfig = {
  primaryColor: "rose",
  secondaryColor: "pink",
  accentColor: "red",
  
  appName: "Rose Dashboard",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};

// All available themes
const themes = {
  default: defaultTheme,
  green: greenTheme,
  minimal: minimalTheme,
  blue: blueTheme,
  purple: purpleTheme,
  amber: amberTheme,
  rose: roseTheme
};

export default function TemplateDashboardPage() {
  const [currentTheme, setCurrentTheme] = useState<keyof typeof themes>("default");
  
  useEffect(() => {
    document.title = themes[currentTheme].appName;
  }, [currentTheme]);
  
  return (
    <TemplateMainLayout
      appName={themes[currentTheme].appName}
      showAdmin={themes[currentTheme].showAdminLink}
    >
      <div className="mb-6 p-4 bg-card rounded-lg border">
        <h2 className="text-lg font-medium mb-2">Theme Selector</h2>
        <div className="flex flex-wrap gap-2">
          {Object.keys(themes).map((themeName) => (
            <button
              key={themeName}
              onClick={() => setCurrentTheme(themeName as keyof typeof themes)}
              className={`px-3 py-1.5 rounded-md text-sm ${
                currentTheme === themeName 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary hover:bg-secondary/80"
              }`}
            >
              {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <TemplateDashboard />
    </TemplateMainLayout>
  );
}
