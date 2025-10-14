import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Shield, Leaf, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: 'OASIS Microcell Technology',
    description: 'Revolutionary porous carbon foam enhances electron transport, reducing internal resistance and charge times.'
  },
  {
    icon: Shield,
    title: 'Thermal Stability & Safety',
    description: 'Operates reliably under extreme heat, pressure, and vibration. Mitigates thermal runaway risks.'
  },
  {
    icon: Award,
    title: 'Award-Winning Innovation',
    description: 'R&D100 Award and Wall Street Journal Technology Innovation Award recipient.'
  },
  {
    icon: Leaf,
    title: 'Sustainability First',
    description: 'Committed to eco-conscious materials and high recyclability for reduced carbon footprint.'
  },
];

export default function FeaturesSection() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
              <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        );
      })}
    </div>
  );
}
