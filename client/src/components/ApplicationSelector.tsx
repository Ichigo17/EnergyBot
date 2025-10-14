import { Card, CardContent } from "@/components/ui/card";
import { Anchor, Caravan, Truck, Sun } from "lucide-react";

interface ApplicationSelectorProps {
  selected?: string;
  onSelect?: (app: string) => void;
}

const applications = [
  { id: 'marine', name: 'Marine', icon: Anchor, description: 'Boats & Yachts' },
  { id: 'rv', name: 'RV', icon: Caravan, description: 'Recreational Vehicles' },
  { id: 'trucking', name: 'Trucking', icon: Truck, description: 'Commercial Fleets' },
  { id: 'solar', name: 'Solar', icon: Sun, description: 'Off-Grid Power' },
];

export default function ApplicationSelector({ selected, onSelect }: ApplicationSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {applications.map((app) => {
        const Icon = app.icon;
        const isSelected = selected === app.id;
        
        return (
          <Card
            key={app.id}
            className={`cursor-pointer hover-elevate active-elevate-2 transition-all ${
              isSelected ? 'border-primary border-2' : ''
            }`}
            onClick={() => onSelect?.(app.id)}
            data-testid={`card-app-${app.id}`}
          >
            <CardContent className="p-6 text-center">
              <Icon className={`w-12 h-12 mx-auto mb-3 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
              <h3 className="font-semibold mb-1">{app.name}</h3>
              <p className="text-xs text-muted-foreground">{app.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
