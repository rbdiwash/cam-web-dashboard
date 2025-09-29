import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

export function UpcomingMatches({ className }) {
  const matches = [
    {
      id: 1,
      teamA: "Thunder Bolts",
      teamB: "Lightning Strikes",
      date: "2025-01-15",
      time: "10:00 AM",
      venue: "Central Cricket Ground",
      tournament: "Summer Championship",
      status: "upcoming",
    },
    {
      id: 2,
      teamA: "Royal Challengers",
      teamB: "Super Kings",
      date: "2025-01-16",
      time: "2:00 PM",
      venue: "Sports Complex",
      tournament: "Summer Championship",
      status: "upcoming",
    },
    {
      id: 3,
      teamA: "Warriors",
      teamB: "Knights",
      date: "2025-01-17",
      time: "4:00 PM",
      venue: "Community Ground",
      tournament: "Summer Championship",
      status: "upcoming",
    },
    {
      id: 4,
      teamA: "Eagles",
      teamB: "Falcons",
      date: "2025-01-18",
      time: "11:00 AM",
      venue: "Stadium A",
      tournament: "Summer Championship",
      status: "upcoming",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "live":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Upcoming Matches
        </CardTitle>
        <CardDescription>Next scheduled cricket matches</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {matches.map((match) => (
          <div key={match.id} className="border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <Badge className={getStatusColor(match.status)}>
                {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {match.tournament}
              </span>
            </div>

            <div className="flex items-center justify-center space-x-4">
              <div className="text-center">
                <p className="font-semibold">{match.teamA}</p>
              </div>
              <div className="text-muted-foreground">vs</div>
              <div className="text-center">
                <p className="font-semibold">{match.teamB}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(match.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{match.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{match.venue}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" variant="outline" className="flex-1">
                View Details
              </Button>
              <Button size="sm" className="flex-1">
                Live Score
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
