
# Universal Dashboard Template System

This documentation provides a guide to the universal template system included in the project. These templates are designed to be easily customizable for various use cases while maintaining a consistent look and feel.

## Overview

The template system consists of:
- Layouts (MainLayout, Sidebar, Navbar)
- Dashboard components
- Pre-built UI components (cards, stats, etc.)
- Theme customization options

## Template Routes

Access the templates through these routes:
- `/templates` - Example template page
- `/templates/dashboard` - Universal dashboard template

## Layout Components

### MainLayout

The `TemplateMainLayout` component is a wrapper for all template pages, providing a consistent layout with header, sidebar and content area.

```tsx
import { TemplateMainLayout } from '@/templates/layouts/MainLayout';

<TemplateMainLayout
  appName="Your App Name"
  logo={<YourLogoComponent />} // Optional
  showAdmin={false} // Set to true for admin view
>
  {/* Your page content */}
</TemplateMainLayout>
```

### Sidebar

The sidebar can be customized with different menu items:

```tsx
// Custom sidebar menu items
const mainMenuItems = [
  { icon: <Home className="h-4 w-4" />, label: "Dashboard", href: "/dashboard" },
  { icon: <Activity className="h-4 w-4" />, label: "Analytics", href: "/analytics" },
  // Add more items as needed
];

<TemplateMainLayout
  appName="Your App Name"
  mainMenuItems={mainMenuItems}
>
  {/* Content */}
</TemplateMainLayout>
```

### Navbar

The navbar automatically adapts to match the sidebar configuration.

## Dashboard Components

### UserDashboard

A complete dashboard template with:
- Header with actions
- Stats cards
- Live content section
- Quick actions
- Grid-based layout for various content types

```tsx
import { TemplateUserDashboard } from '@/templates/dashboard/UserDashboard';

<TemplateUserDashboard />
```

## UI Components

### CardStat

Display statistics with trend indicators:

```tsx
import { CardStat } from '@/templates/components/CardStat';

<CardStat
  title="Revenue"
  value="$45,231"
  icon={<DollarSign className="h-4 w-4" />}
  trend={{ value: "+20.1% from last month", positive: true }}
/>
```

### DataTable

Display tabular data with customizable columns:

```tsx
import { DataTable } from '@/templates/components/DataTable';

const columns = [
  { header: "Name", accessorKey: "name" },
  { header: "Status", accessorKey: "status" },
  // Add more columns as needed
];

<DataTable
  data={yourData}
  columns={columns}
  onRowClick={(item) => console.log(item)}
/>
```

## Theme Customization

You can customize the appearance of the templates using our theme system:

### Available Themes

The template system includes several pre-configured themes:

1. **Default Theme** - Blue color scheme
2. **Green Theme** - Nature-inspired color scheme
3. **Minimal Theme** - Clean, minimalist design
4. **Blue Theme** - Deep blue color scheme
5. **Purple Theme** - Vibrant purple accent colors
6. **Amber Theme** - Warm amber/orange scheme
7. **Rose Theme** - Pink and rose color scheme

### Theme Configuration

Each theme is defined by a `ThemeConfig` object:

```typescript
interface ThemeConfig {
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
```

### Custom Theme Creation

To create a custom theme:

```typescript
import { ThemeConfig } from '@/templates/theme/ThemeConfig';

const customTheme: ThemeConfig = {
  primaryColor: "indigo",
  secondaryColor: "gray",
  accentColor: "cyan",
  
  appName: "My Custom App",
  
  sidebarWidth: "16rem",
  navbarHeight: "4rem",
  containerMaxWidth: "1400px",
  
  showAdminLink: true,
  enableDarkMode: true,
};
```

## Creating New Pages

To create a new template page:

1. Create a new file in `src/templates/pages/`
2. Use the `TemplateMainLayout` component as a wrapper
3. Add your content inside
4. Add the route to `App.tsx`

Example:

```tsx
import { TemplateMainLayout } from '@/templates/layouts/MainLayout';
import { ThemeConfig, defaultTheme } from '@/templates/theme/ThemeConfig';

export default function YourNewPage() {
  return (
    <TemplateMainLayout 
      appName={defaultTheme.appName}
      showAdmin={defaultTheme.showAdminLink}
    >
      {/* Your content */}
    </TemplateMainLayout>
  );
}
```

## Variables Reference

Here are common variables used in the templates that you can customize:

| Variable | Description | Example Values |
|----------|-------------|---------------|
| appName | Application name | "Dashboard", "Admin Portal" |
| showAdmin | Toggle admin interface | true/false |
| mainMenuItems | Main navigation items | Array of {icon, label, href} objects |
| adminMenuItems | Admin navigation items | Array of {icon, label, href} objects |
| theme | UI theme variant | "default", "blue", "green", etc. |

## Best Practices

1. Keep components small and focused
2. Reuse template components where possible
3. Follow the established design patterns
4. Use Tailwind classes for styling
5. Use lucide-react icons for consistency

Happy templating!
