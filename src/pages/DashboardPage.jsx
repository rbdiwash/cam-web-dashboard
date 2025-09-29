import { DashboardHeader } from "../components/dashboard/dashboard-header";
import { StatsCards } from "../components/dashboard/stats-cards";
import { RecentActivity } from "../components/dashboard/recent-activity";
import { UpcomingMatches } from "../components/dashboard/upcoming-matches";

function DashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader
        heading="Dashboard"
        text="Welcome to your cricket scoring dashboard."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCards />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <UpcomingMatches className="col-span-4" />
        <RecentActivity className="col-span-3" />
      </div>
    </div>
  );
}

export default DashboardPage;
