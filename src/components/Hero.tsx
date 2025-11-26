import { Button } from "@/components/ui/button";
import { Plane, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroJet from "@/assets/hero-jet.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroJet}
          alt="Luxury private jet at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-aviation-navy/95 via-aviation-navy/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-background/10 backdrop-blur-sm">
            <span className="text-primary text-sm font-semibold tracking-wide">SETH CHARLES AVIATION</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-foreground">Private Charter Flights for</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-accent">VIPs, Cargo & Corporate</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
            Reliable, fast, and personalized aviation services across Kenya & the region. 
            Your journey, our expertise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              onClick={() => navigate("/booking")}
              size="lg"
              className="group bg-gradient-accent text-primary-foreground hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              <Plane className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              Book a Charter
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Us
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
