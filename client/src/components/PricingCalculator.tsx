import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PricingCalculator() {
  const [quantity, setQuantity] = useState(1);
  const [application, setApplication] = useState("marine");

  const msrp = 450;
  
  const getDiscount = (qty: number) => {
    if (qty >= 100) return 0.25;
    if (qty >= 50) return 0.22;
    if (qty >= 1) return 0.18;
    return 0;
  };

  const discount = getDiscount(quantity);
  const discountedPrice = msrp * (1 - discount);
  const distributorMargin = 85;
  const retailerMargin = 85;
  const totalCost = discountedPrice;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pricing Calculator</CardTitle>
        <CardDescription>Calculate your pricing based on order quantity</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="quantity">Order Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              data-testid="input-quantity"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="application">Application</Label>
            <Select value={application} onValueChange={setApplication}>
              <SelectTrigger id="application" data-testid="select-application">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="marine">Marine</SelectItem>
                <SelectItem value="rv">RV</SelectItem>
                <SelectItem value="solar">Solar</SelectItem>
                <SelectItem value="trucking">Trucking</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3 p-4 bg-muted rounded-lg font-mono text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">MSRP</span>
            <span data-testid="text-msrp">${msrp.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Discount ({(discount * 100).toFixed(0)}%)</span>
            <span className="text-destructive" data-testid="text-discount">-${(msrp * discount).toFixed(2)}</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="text-muted-foreground">Price per Unit</span>
            <span data-testid="text-unit-price">${discountedPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Distributor Margin</span>
            <span data-testid="text-distributor-margin">${distributorMargin.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Retailer Margin</span>
            <span data-testid="text-retailer-margin">${retailerMargin.toFixed(2)}</span>
          </div>
          <div className="border-t-2 border-primary pt-3 flex justify-between font-semibold text-base">
            <span>Total (x{quantity})</span>
            <span className="text-primary" data-testid="text-total">${(totalCost * quantity).toFixed(2)}</span>
          </div>
        </div>

        <div className="text-xs text-muted-foreground space-y-1">
          <p>• 1-49 units: 18% discount + drop shipping</p>
          <p>• 50-99 units: 22% discount + loyalty rebates</p>
          <p>• 100+ units: 25% discount + extended demo</p>
        </div>
      </CardContent>
    </Card>
  );
}
