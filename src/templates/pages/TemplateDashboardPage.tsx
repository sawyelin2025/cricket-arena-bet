
import { TemplateMainLayout } from '@/templates/layouts/MainLayout';
import { TemplateUserDashboard } from '@/templates/dashboard/UserDashboard';

export default function TemplateDashboardPage() {
  return (
    <TemplateMainLayout
      appName="Universal Dashboard"
      showAdmin={false}
    >
      <TemplateUserDashboard />
    </TemplateMainLayout>
  );
}
