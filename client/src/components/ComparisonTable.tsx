import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

export default function ComparisonTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Technology Comparison</CardTitle>
        <CardDescription>See how Firefly MCF outperforms traditional batteries</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold">Feature</th>
                <th className="text-center py-3 px-4">
                  <Badge className="bg-primary" data-testid="badge-firefly">Firefly MCF</Badge>
                </th>
                <th className="text-center py-3 px-4 text-muted-foreground">VRLA AGM</th>
                <th className="text-center py-3 px-4 text-muted-foreground">Lithium</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover-elevate">
                <td className="py-3 px-4 font-medium">Cycle Life</td>
                <td className="text-center py-3 px-4 font-mono">3600+ cycles</td>
                <td className="text-center py-3 px-4 text-muted-foreground font-mono">800-1200</td>
                <td className="text-center py-3 px-4 text-muted-foreground font-mono">2000-5000</td>
              </tr>
              <tr className="border-b hover-elevate">
                <td className="py-3 px-4 font-medium">Efficiency</td>
                <td className="text-center py-3 px-4 font-mono">90-95%</td>
                <td className="text-center py-3 px-4 text-muted-foreground font-mono">75-85%</td>
                <td className="text-center py-3 px-4 text-muted-foreground font-mono">92-98%</td>
              </tr>
              <tr className="border-b hover-elevate">
                <td className="py-3 px-4 font-medium">Temperature Range</td>
                <td className="text-center py-3 px-4 font-mono">-20°C to +60°C</td>
                <td className="text-center py-3 px-4 text-muted-foreground font-mono">-10°C to +45°C</td>
                <td className="text-center py-3 px-4 text-muted-foreground font-mono">-10°C to +55°C</td>
              </tr>
              <tr className="border-b hover-elevate">
                <td className="py-3 px-4 font-medium">Thermal Runaway Risk</td>
                <td className="text-center py-3 px-4">
                  <Check className="w-5 h-5 text-primary mx-auto" data-testid="icon-check-firefly" />
                </td>
                <td className="text-center py-3 px-4">
                  <span className="text-muted-foreground">Gas Emission</span>
                </td>
                <td className="text-center py-3 px-4">
                  <X className="w-5 h-5 text-destructive mx-auto" />
                </td>
              </tr>
              <tr className="hover-elevate">
                <td className="py-3 px-4 font-medium">Vibration Resistant</td>
                <td className="text-center py-3 px-4">
                  <Check className="w-5 h-5 text-primary mx-auto" />
                </td>
                <td className="text-center py-3 px-4">
                  <Check className="w-5 h-5 text-muted-foreground mx-auto" />
                </td>
                <td className="text-center py-3 px-4">
                  <Check className="w-5 h-5 text-muted-foreground mx-auto" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
