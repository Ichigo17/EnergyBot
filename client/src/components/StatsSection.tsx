import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: '15,000+', label: 'Batteries Deployed', sublabel: 'North America' },
  { value: '3600+', label: 'Cycle Life', sublabel: 'at 50% DOD' },
  { value: '90-95%', label: 'Efficiency', sublabel: 'Industry Leading' },
  { value: '4', label: 'Key Markets', sublabel: 'Marine, RV, Trucking, Solar' },
];

export default function StatsSection() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} data-testid={`card-stat-${index}`}>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-2" data-testid={`text-stat-value-${index}`}>
              {stat.value}
            </div>
            <div className="font-semibold mb-1">{stat.label}</div>
            <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
