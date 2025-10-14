import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ChatWidget from "@/components/ChatWidget";
import ThemeToggle from "@/components/ThemeToggle";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import ApplicationSelector from "@/components/ApplicationSelector";
import ProductCard from "@/components/ProductCard";
import PricingCalculator from "@/components/PricingCalculator";
import ComparisonTable from "@/components/ComparisonTable";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState("marine");

  //todo: remove mock functionality - product data will come from backend
  const products = [
    {
      name: "MCF G31M",
      application: "Marine",
      cycleLife: "3600+ cycles",
      temperature: "-20°C to +60°C",
      efficiency: "90-95%",
      price: "$450"
    },
    {
      name: "MCF RV Pro",
      application: "RV",
      cycleLife: "3600+ cycles",
      temperature: "-20°C to +60°C",
      efficiency: "90-95%",
      price: "$450"
    },
    {
      name: "MCF Solar Max",
      application: "Solar",
      cycleLife: "3600+ cycles",
      temperature: "-20°C to +60°C",
      efficiency: "92-95%",
      price: "$450"
    },
    {
      name: "MCF Fleet",
      application: "Trucking",
      cycleLife: "3500+ cycles",
      temperature: "-20°C to +60°C",
      efficiency: "90-95%",
      price: "$450"
    }
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">F</span>
            </div>
            <span className="font-bold text-xl">Firefly Energy</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsChatOpen(true)}
              data-testid="button-chat-header"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Ask AI
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <HeroSection onOpenChat={() => setIsChatOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 py-16 space-y-24">
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Industry-Leading Performance</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Firefly batteries deliver superior results across all key metrics
            </p>
          </div>
          <StatsSection />
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Firefly?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Revolutionary carbon foam technology backed by award-winning innovation
            </p>
          </div>
          <FeaturesSection />
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Select Your Application</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find the perfect battery solution for your specific needs
            </p>
          </div>
          <ApplicationSelector selected={selectedApp} onSelect={setSelectedApp} />
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our complete line of OASIS Microcell Carbon Foam batteries
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <ComparisonTable />
          <PricingCalculator />
        </section>

        <section className="bg-muted rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our growing network of distributors and retailers across North America. 
            Minimum order: 200 batteries per month.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" data-testid="button-become-distributor">
              Become a Distributor
            </Button>
            <Button size="lg" variant="outline" data-testid="button-contact-sales">
              Contact Sales
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t mt-24 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">F</span>
                </div>
                <span className="font-bold text-lg">Firefly Energy</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Revolutionizing battery technology with innovative carbon foam solutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Products</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Marine Batteries</li>
                <li>RV Batteries</li>
                <li>Trucking Solutions</li>
                <li>Solar Storage</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Technology</li>
                <li>Partnerships</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Documentation</li>
                <li>Distributor Login</li>
                <li>FAQ</li>
                <li>Warranty</li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 Firefly Energy. All rights reserved. OASIS Microcell is a registered trademark.</p>
          </div>
        </div>
      </footer>

      <ChatWidget isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
    </div>
  );
}
