import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Users, Clock, Globe, Shield } from "lucide-react";

const serviceDetails: { [key: string]: any } = {
  "vip-charter": {
    title: "VIP Charter Flights",
    subtitle: "Luxury Private Jet Travel",
    description: "Experience the pinnacle of private aviation with our VIP charter services, designed for executives, celebrities, and discerning travelers who demand excellence.",
    image: "🛩️",
    fullDescription: [
      "At Seth Charles Aviation, we understand that your time is precious and your standards are exceptional. Our VIP Charter Flights service offers the ultimate in luxury, privacy, and personalized service.",
      "Whether you're traveling for business, leisure, or special occasions, our fleet of modern aircraft and dedicated crew ensure every moment of your journey is unforgettable."
    ],
    features: [
      "Custom departure and arrival times tailored to your schedule",
      "Private cabin with luxury amenities and entertainment systems",
      "Personalized catering and beverage services",
      "Direct access to exclusive terminals and lounges",
      "Flexible routing options and remote destination capabilities",
      "24/7 concierge support and ground transportation"
    ],
    benefits: [
      { icon: Clock, text: "Time Savings", desc: "Avoid commercial airport queues and delays" },
      { icon: Shield, text: "Privacy & Security", desc: "Completely private aircraft with confidentiality" },
      { icon: Users, text: "Flexibility", desc: "Travel on your schedule with your chosen companions" },
      { icon: Globe, text: "Exclusive Access", desc: "Reach remote destinations unavailable to commercial flights" }
    ],
    pricing: "Starting from $5,000 per flight hour",
    availability: "24/7 booking available with 6 hours notice"
  },
  "cargo": {
    title: "Cargo Flights",
    subtitle: "Time-Sensitive Freight & Logistics",
    description: "Fast, reliable cargo delivery across Kenya and the East African region with specialized handling for high-value and sensitive goods.",
    image: "📦",
    fullDescription: [
      "Our cargo flight services are engineered for speed and reliability. We specialize in time-sensitive deliveries, high-value shipments, and goods requiring specialized handling.",
      "From pharmaceutical shipments to important documents, our experienced team ensures your cargo arrives safely and on schedule."
    ],
    features: [
      "Fast turnaround times with same-day delivery options",
      "Specialized handling for fragile and sensitive cargo",
      "Real-time tracking and shipment monitoring",
      "Insured cargo transportation",
      "Flexible scheduling with quick response times",
      "Compliance with international shipping standards"
    ],
    benefits: [
      { icon: Clock, text: "Speed", desc: "Same-day delivery to major East African cities" },
      { icon: Shield, text: "Security", desc: "Fully insured cargo with complete tracking" },
      { icon: Globe, text: "Wide Network", desc: "Reach remote and rural locations efficiently" },
      { icon: Users, text: "Expert Handling", desc: "Professional crew trained in cargo management" }
    ],
    pricing: "Competitive rates from $2,500 per flight hour",
    availability: "24/7 availability for urgent shipments"
  },
  "helicopter": {
    title: "Helicopter Services",
    subtitle: "Urban Transfers & Scenic Tours",
    description: "Fast helicopter transfers for business travel and unforgettable scenic tours over Kenya's most beautiful landscapes.",
    image: "🚁",
    fullDescription: [
      "Our helicopter services offer unmatched speed and flexibility for business transfers, emergency evacuations, and scenic tours.",
      "With access to numerous landing sites, our helicopters bypass traditional airports, getting you to your destination in minutes."
    ],
    features: [
      "Direct urban-to-urban transfers avoiding traffic",
      "Multiple landing sites and exclusive access areas",
      "Scenic tour packages over natural attractions",
      "Medical evacuation and emergency services",
      "Photography and film production support",
      "Corporate team-building experiences"
    ],
    benefits: [
      { icon: Clock, text: "Speed", desc: "Bypass ground traffic with aerial routes" },
      { icon: Globe, text: "Access", desc: "Land in remote areas and exclusive venues" },
      { icon: Users, text: "Experience", desc: "Unforgettable aerial perspectives" },
      { icon: Shield, text: "Safety", desc: "Experienced pilots with excellent safety records" }
    ],
    pricing: "Starting from $3,000 per flight hour",
    availability: "Daily operations, bookings from 24 hours notice"
  },
  "corporate": {
    title: "Corporate Charter",
    subtitle: "Business Aviation Solutions",
    description: "Dedicated aircraft leasing and charter solutions designed for corporate teams, executive travel, and business operations.",
    image: "💼",
    fullDescription: [
      "Seth Charles Aviation provides comprehensive corporate charter solutions that integrate seamlessly with your business operations.",
      "From executive travel to team relocations, our services are designed to maximize productivity while maintaining the highest standards of professionalism and comfort."
    ],
    features: [
      "Dedicated aircraft for extended contracts",
      "Regular route scheduling for recurring travel needs",
      "On-demand charter for flexible corporate travel",
      "Conference and meeting space onboard",
      "Integrated ground transportation and logistics",
      "Customized crew uniforms and branding options"
    ],
    benefits: [
      { icon: Users, text: "Team Efficiency", desc: "Conduct business during flight time" },
      { icon: Clock, text: "Scheduling Control", desc: "Align flight times with your business needs" },
      { icon: Shield, text: "Consistency", desc: "Same aircraft and crew for continuity" },
      { icon: Globe, text: "Global Reach", desc: "International routing and partnerships" }
    ],
    pricing: "Customized quotes based on utilization",
    availability: "Contract-based with flexible terms"
  },
  "aircraft-leasing": {
    title: "Aircraft Leasing",
    subtitle: "Short-Term & Long-Term Leasing",
    description: "Flexible aircraft leasing options for operators seeking temporary or extended aircraft availability without capital expenditure.",
    image: "✈️",
    fullDescription: [
      "Our aircraft leasing program offers flexible options ranging from short-term charters to long-term leasing agreements.",
      "Perfect for operators expanding capacity, seasonal needs, or testing markets before making permanent acquisitions."
    ],
    features: [
      "Short-term leases from days to weeks",
      "Medium-term leases from weeks to months",
      "Long-term leases with flexible exit clauses",
      "Fully serviced aircraft with crew available",
      "Maintenance and insurance included",
      "Transparent pricing with no hidden costs"
    ],
    benefits: [
      { icon: Globe, text: "Flexibility", desc: "Lease only what you need, when you need it" },
      { icon: Shield, text: "No Capital Investment", desc: "Preserve cash for operations" },
      { icon: Clock, text: "Quick Deployment", desc: "Aircraft ready within days" },
      { icon: Users, text: "Full Support", desc: "Maintenance and operational support included" }
    ],
    pricing: "Starting from $4,000 per day for short-term leases",
    availability: "Year-round with advance booking"
  },
  "regional": {
    title: "Regional & International",
    subtitle: "Cross-Border Aviation Solutions",
    description: "Seamless connections across Kenya, East Africa, and international destinations with expertise in complex routing and regulatory compliance.",
    image: "🌍",
    fullDescription: [
      "Our regional and international services connect Kenya with major cities across Africa and beyond.",
      "With extensive experience in cross-border operations, we handle all regulatory requirements and provide comprehensive ground support at every destination."
    ],
    features: [
      "Daily scheduled flights to major regional hubs",
      "Charter services to any African destination",
      "International flight planning and support",
      "Visa and customs assistance",
      "Ground handling and accommodation coordination",
      "Multi-stop itineraries with seamless connections"
    ],
    benefits: [
      { icon: Globe, text: "Wide Network", desc: "Connections to 50+ African destinations" },
      { icon: Shield, text: "Compliance", desc: "Full regulatory and customs expertise" },
      { icon: Users, text: "Support", desc: "On-ground assistance at every stop" },
      { icon: Clock, text: "Efficiency", desc: "Optimized routing and minimal connections" }
    ],
    pricing: "Competitive international rates available",
    availability: "Flexible scheduling with advance coordination"
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  
  const service = serviceDetails[serviceId || ""];

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Service not found</h1>
          <Button onClick={() => navigate("/")} className="bg-gradient-accent">
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-aviation-navy/95 via-aviation-navy/80 to-transparent pt-28 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/#services")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Services
          </button>
          <div className="max-w-4xl">
            <div className="text-5xl mb-4">{service.image}</div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">{service.title}</h1>
            <p className="text-xl text-primary font-semibold">{service.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Overview */}
          <Card className="bg-card border-border/50">
            <CardHeader>
              <CardTitle>Service Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg text-muted-foreground">{service.description}</p>
              {service.fullDescription.map((paragraph: string, idx: number) => (
                <p key={idx} className="text-muted-foreground leading-relaxed">{paragraph}</p>
              ))}
            </CardContent>
          </Card>

          {/* Key Features */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.features.map((feature: string, idx: number) => (
                <Card key={idx} className="bg-card border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-foreground">{feature}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Why This Service?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.benefits.map((benefit: any, idx: number) => {
                const Icon = benefit.icon;
                return (
                  <Card key={idx} className="bg-card border-border/50 hover:shadow-premium transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{benefit.text}</h3>
                          <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary mb-2">{service.pricing}</p>
                <p className="text-muted-foreground text-sm">Custom quotes available for bulk bookings</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground font-semibold mb-2">{service.availability}</p>
                <p className="text-muted-foreground text-sm">Contact us for special scheduling needs</p>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="pt-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Book?</h3>
              <p className="text-muted-foreground mb-6">
                Contact our booking team to reserve this service or get more information.
              </p>
              <Button 
                onClick={() => navigate("/booking")}
                size="lg"
                className="bg-gradient-accent text-primary-foreground hover:shadow-glow transition-all duration-300"
              >
                Book This Service
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
