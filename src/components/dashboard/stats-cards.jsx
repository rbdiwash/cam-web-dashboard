import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Users, Trophy, Calendar, FileText } from "lucide-react";

export function StatsCards() {
  const stats = [
    {
      title: "Total Teams",
      value: "24",
      description: "+2 from last month",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Active Tournaments",
      value: "8",
      description: "+1 from last month",
      icon: Trophy,
      color: "text-green-600",
    },
    {
      title: "Upcoming Matches",
      value: "12",
      description: "Next 7 days",
      icon: Calendar,
      color: "text-orange-600",
    },
    {
      title: "Total Posts",
      value: "156",
      description: "+12 from last week",
      icon: FileText,
      color: "text-purple-600",
    },
  ];

  return (
    <>
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
