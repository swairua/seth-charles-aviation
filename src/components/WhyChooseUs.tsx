import { Shield, Clock, Award, HeadphonesIcon, Wrench, MapPin } from "lucide-react";

const features = [
  {
    icon: Wrench,
    title: "Aviation Engineer Expertise",
    description: "Led by an experienced aviation engineer with deep technical knowledge",
  },
  {
    icon: MapPin,
    title: "Strong Network",
    description: "Extensive connections with aircraft owners across the region",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "Successful VIP, cargo, and specialized flight operations",
  },
  {
    icon: Clock,
    title: "Fast & Flexible",
    description: "Quick booking with tailored routes for your specific needs",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Availability",
    description: "Round-the-clock support for urgent charter requirements",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Rigorous maintenance standards and safety protocols",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-accent">Seth Charles Aviation</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Trust, expertise, and personalized service in every flight
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-gradient-card border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
