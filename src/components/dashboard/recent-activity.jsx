import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Clock, Trophy, Users, FileText } from "lucide-react";

export function RecentActivity({ className }) {
  const activities = [
    {
      id: 1,
      type: "match",
      title: "Team A vs Team B",
      description: "Match completed - Team A won by 45 runs",
      time: "2 hours ago",
      icon: Trophy,
      color: "text-green-600",
    },
    {
      id: 2,
      type: "team",
      title: "New Team Registered",
      description: "Thunder Bolts joined the tournament",
      time: "4 hours ago",
      icon: Users,
      color: "text-blue-600",
    },
    {
      id: 3,
      type: "post",
      title: "New Post Published",
      description: "Tournament schedule updated for next week",
      time: "6 hours ago",
      icon: FileText,
      color: "text-purple-600",
    },
    {
      id: 4,
      type: "match",
      title: "Team C vs Team D",
      description: "Match in progress - Team C batting",
      time: "8 hours ago",
      icon: Clock,
      color: "text-orange-600",
    },
    {
      id: 5,
      type: "tournament",
      title: "Tournament Update",
      description: "Quarter-finals draw announced",
      time: "1 day ago",
      icon: Trophy,
      color: "text-green-600",
    },
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
        <CardDescription>
          Latest updates from your cricket dashboard
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`p-2 rounded-full bg-gray-100 ${activity.color}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{activity.title}</p>
                <Badge variant="secondary" className="text-xs">
                  {activity.time}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {activity.description}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
