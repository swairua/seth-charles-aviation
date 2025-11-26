import { Plane, Package, Building2, Globe, Key, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: Users,
    title: "VIP Charter Flights",
    description: "Luxury private jet travel for executives, celebrities, and dignitaries with personalized service.",
    id: "vip-charter",
  },
  {
    icon: Package,
    title: "Cargo Flights",
    description: "Time-sensitive cargo delivery including specialized freight and high-value goods.",
    id: "cargo",
  },
  {
    icon: Plane,
    title: "Helicopter Services",
    description: "Quick urban transfers, scenic tours, and access to remote locations.",
    id: "helicopter",
  },
  {
    icon: Building2,
    title: "Corporate Charter",
    description: "Dedicated business aviation solutions for corporate teams and executives.",
    id: "corporate",
  },
  {
    icon: Key,
    title: "Aircraft Leasing",
    description: "Flexible aircraft hire and leasing options for short-term or extended needs.",
    id: "aircraft-leasing",
  },
  {
    icon: Globe,
    title: "Regional & International",
    description: "Seamless connections across Kenya, East Africa, and international destinations.",
    id: "regional",
  },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-accent">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive aviation solutions tailored to your specific needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className="group bg-gradient-card border-border/50 backdrop-blur-sm hover:shadow-premium hover:border-primary/30 transition-all duration-500 hover:-translate-y-2"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>
                  <Button
                    onClick={() => navigate(`/service/${service.id}`)}
                    variant="ghost"
                    className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-semibold"
                  >
                    Learn more →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
