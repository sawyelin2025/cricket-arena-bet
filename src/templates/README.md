
# Dashboard Templates

This folder contains reusable dashboard templates and layouts that can be adapted for any application.

## Structure

- `layouts/` - Base layout components (MainLayout, Sidebar, Navbar)
- `dashboard/` - Dashboard page templates
- `components/` - Reusable template components
- `theme/` - Theme configuration and utilities

## Usage

Import and use these templates in your application by replacing the content and theme variables to match your application's needs.

```tsx
import { TemplateMainLayout } from "@/templates/layouts/MainLayout";
import { TemplateDashboard } from "@/templates/dashboard/Dashboard";

function MyApp() {
  return (
    <TemplateMainLayout>
      <TemplateDashboard />
    </TemplateMainLayout>
  );
}
```

See the documentation in `/docs/templates.md` for more details and customization options.
