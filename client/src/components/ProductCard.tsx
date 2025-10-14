import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Battery, Thermometer, Zap, Clock } from "lucide-react";

interface ProductCardProps {
  name: string;
  application: string;
  cycleLife: string;
  temperature: string;
  efficiency: string;
  price: string;
}

export default function ProductCard({ 
  name, 
  application, 
  cycleLife, 
  temperature, 
  efficiency, 
  price 
}: ProductCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-product-${name.toLowerCase().replace(/\s/g, '-')}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-xl">{name}</CardTitle>
          <Badge variant="secondary" data-testid="badge-application">{application}</Badge>
        </div>
        <CardDescription>OASIS Microcell Carbon Foam Technology</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Cycle Life</p>
              <p className="text-sm font-medium">{cycleLife}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Thermometer className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Temperature</p>
              <p className="text-sm font-medium">{temperature}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Zap className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Efficiency</p>
              <p className="text-sm font-medium">{efficiency}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Battery className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">MSRP</p>
              <p className="text-sm font-medium">{price}</p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button className="flex-1" data-testid="button-view-details">View Details</Button>
        <Button variant="outline" className="flex-1" data-testid="button-get-quote">Get Quote</Button>
      </CardFooter>
    </Card>
  );
}
