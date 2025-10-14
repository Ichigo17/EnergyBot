import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

interface HeroSectionProps {
  onOpenChat?: () => void;
}

export default function HeroSection({ onOpenChat }: HeroSectionProps) {
  return (
    <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #06b6d4 100%)"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 backdrop-blur-[1px]" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
          Revolutionizing Battery Technology
        </h1>
        <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">
          Innovative Carbon Foam Solutions for Marine, RV, Trucking & Solar Applications
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover-elevate active-elevate-2"
            onClick={onOpenChat}
            data-testid="button-chat-hero"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Chat with Our AI Assistant
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover-elevate active-elevate-2"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}
