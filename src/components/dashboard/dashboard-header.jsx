import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export default function DashboardHeader({ heading, text, children }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">{heading}</CardTitle>
        <CardDescription className="text-base">{text}</CardDescription>
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
    </Card>
  );
}
