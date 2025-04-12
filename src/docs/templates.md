# Dashboard Templates Documentation

This documentation provides a guide for using the dashboard templates system included in this project.

## Table of Contents

- [Overview](#overview)
- [Theme System](#theme-system)
- [Layouts](#layouts)
- [Components](#components)
- [Dashboard Templates](#dashboard-templates)
- [Customization Guidelines](#customization-guidelines)

## Overview

The template system provides a set of reusable components and layouts that can be customized to create various dashboard interfaces. These templates are designed to be adaptable for different applications while maintaining a consistent look and feel.

## Theme System

The theme system allows you to customize the appearance of the templates to match your brand.

### Available Variables

| Variable | Description | Default |
|----------|-------------|---------|
| primaryColor | Main brand color | "blue" |
| secondaryColor | Secondary UI color | "slate" |
| accentColor | Accent color for highlights | "violet" |
| appName | Name of your application | "Dashboard Template" |
| sidebarWidth | Width of the sidebar | "16rem" |
| navbarHeight | Height of the navbar | "4rem" |
| containerMaxWidth | Maximum width of content | "1400px" |
| showAdminLink | Whether to show admin link | true |
| enableDarkMode | Whether to enable dark mode | true |

### Example Usage

```tsx
import { TemplateMainLayout } from "@/templates/layouts/MainLayout";
import { ThemeConfig } from "@/templates/theme/ThemeConfig";

const myTheme: ThemeConfig = {
  primaryColor: "green",
  secondaryColor: "gray",
  accentColor: "amber",
  appName: "My Dashboard",
};

function MyApp() {
  return (
    <TemplateMainLayout 
      appName={myTheme.appName}
      // other props
    >
      {/* Your content here */}
    </TemplateMainLayout>
  );
}
```

## Layouts

The template system includes the following layouts:

### MainLayout

The main layout component that includes the navbar and sidebar.

```tsx
<TemplateMainLayout
  appName="My Dashboard"
  logo={<MyLogo />}
  showAdmin={false}
>
  {/* Your content here */}
</TemplateMainLayout>
```

### Navbar

The top navigation bar.

```tsx
<TemplateNavbar
  appName="My Dashboard"
  logo={<MyLogo />}
  showAdmin={false}
  mainMenuItems={[
    { label: "Dashboard", href: "/dashboard" },
    { label: "Analytics", href: "/analytics" },
    // Add more menu items
  ]}
/>
```

### Sidebar

The side navigation menu.

```tsx
<TemplateSidebar
  appName="My Dashboard"
  logo={<MyLogo />}
  showAdmin={false}
  mainMenuItems={[
    { icon: <HomeIcon />, label: "Dashboard", href: "/dashboard" },
    { icon: <ChartIcon />, label: "Analytics", href: "/analytics" },
    // Add more menu items
  ]}
/>
```

## Components

The template system includes the following components:

### CardStat

Display a statistic in a card format.

```tsx
<CardStat
  title="Total Users"
  value="3,456"
  icon={<UsersIcon />}
  trend={{ value: "+12% from last month", positive: true }}
/>
```

### DataTable

Display tabular data with support for loading states.

```tsx
<DataTable
  data={users}
  columns={[
    { header: "Name", accessorKey: "name" },
    { header: "Email", accessorKey: "email" },
    // Add more columns
  ]}
  onRowClick={(user) => selectUser(user)}
  isLoading={loading}
/>
```

## Dashboard Templates

Pre-built dashboard templates:

### TemplateDashboard

A general-purpose dashboard with statistics and tabs.

```tsx
<TemplateDashboard />
```

### TemplateAdminDashboard

A dashboard optimized for admin interfaces.

```tsx
<TemplateAdminDashboard />
```

## Customization Guidelines

When customizing the templates:

1. **Theme Consistency**: Maintain consistent colors and spacing.
2. **Component Structure**: Keep component hierarchy similar to the original templates.
3. **Responsive Design**: Ensure your customizations work on all screen sizes.
4. **Accessibility**: Maintain accessibility features in your customizations.
5. **Performance**: Avoid adding unnecessary heavy dependencies.

## Utility Classes

The template system provides several utility classes:

- `buttonVariants`: Styling variations for buttons
- `cardVariants`: Styling variations for cards
- `sidebarItemVariants`: Styling for sidebar items
- `badgeVariants`: Styling for badges
- `animations`: Animation utility classes

Example usage:

```tsx
import { buttonVariants } from "@/templates/theme/template-utils";

<button className={buttonVariants({ variant: "primary", size: "lg" })}>
  Click Me
</button>
```
