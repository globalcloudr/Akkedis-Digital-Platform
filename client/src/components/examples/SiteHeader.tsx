import SiteHeader from '../SiteHeader';

export default function SiteHeaderExample() {
  return (
    <div className="space-y-4">
      <SiteHeader siteName="Akkedis Digital" isDashboard={false} />
      <div className="h-px bg-border" />
      <SiteHeader siteName="Admin Dashboard" isDashboard={true} onMenuClick={() => console.log('Menu clicked')} />
    </div>
  );
}
