
// Theme configuration options that can be customized
export interface ThemeConfig {
  // Main colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  
  // Brand
  appName: string;
  logo?: React.ReactNode;
  
  // Layout
  sidebarWidth?: string;
  navbarHeight?: string;
  containerMaxWidth?: string;
  
  // Options
  showAdminLink?: boolean;
  enableDarkMode?: boolean;
}

// Default theme configuration
export const defaultTheme: ThemeConfig = {
  primaryColor: "blue",
  secondaryColor: "slate",
  accentColor: "violet",
  
  appName: "Dashboard Template",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};

// Example of an alternate theme
export const greenTheme: ThemeConfig = {
  primaryColor: "green",
  secondaryColor: "slate",
  accentColor: "amber",
  
  appName: "Green Dashboard",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};

// Example of a minimal theme
export const minimalTheme: ThemeConfig = {
  primaryColor: "zinc",
  secondaryColor: "zinc",
  accentColor: "indigo",
  
  appName: "Minimal",
  
  sidebarWidth: "14rem",
  navbarHeight: "3.5rem",
  containerMaxWidth: "1200px",
  
  showAdminLink: false,
  enableDarkMode: true,
};
