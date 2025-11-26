import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Package as Box } from "lucide-react";
import { useNavigate } from "react-router-dom";
import helicopterImg from "@/assets/helicopter.jpg";
import caravanImg from "@/assets/caravan.jpg";
import privateJetImg from "@/assets/private-jet.jpg";
import regionalJetImg from "@/assets/regional-jet.jpg";
import cargoPlaneImg from "@/assets/cargo-plane.jpg";

const fleet = [
  {
    name: "Executive Helicopters",
    model: "Various Models",
    image: helicopterImg,
    capacity: "4-8",
    type: "passengers",
    description: "Perfect for urban transfers and scenic tours",
    id: "executive-helicopters",
  },
  {
    name: "Cessna Caravan",
    model: "208 Series",
    image: caravanImg,
    capacity: "9-14",
    type: "passengers",
    description: "Versatile turboprop for cargo and passengers",
    id: "cessna-caravan",
  },
  {
    name: "Private Jets",
    model: "Light to Midsize",
    image: privateJetImg,
    capacity: "6-12",
    type: "passengers",
    description: "Luxury business jets with premium amenities",
    id: "private-jets",
  },
  {
    name: "Regional Jets",
    model: "CRJ Series",
    image: regionalJetImg,
    capacity: "50-100",
    type: "passengers",
    description: "Efficient regional travel solutions",
    id: "regional-jets",
  },
  {
    name: "Cargo Aircraft",
    model: "Boeing 737F",
    image: cargoPlaneImg,
    capacity: "18-20",
    type: "tons",
    description: "Heavy cargo and freight operations",
    id: "cargo-aircraft",
  },
];

const Fleet = () => {
  const navigate = useNavigate();

  return (
    <section id="fleet" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-accent">Fleet</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Modern, well-maintained aircraft for every mission
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {fleet.map((aircraft, index) => (
            <Card 
              key={index}
              className="group overflow-hidden bg-card border-border/50 hover:shadow-premium hover:border-primary/30 transition-all duration-500"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={aircraft.image}
                  alt={aircraft.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl flex items-center justify-between">
                  {aircraft.name}
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    {aircraft.type === "passengers" ? (
                      <Users className="h-4 w-4" />
                    ) : (
                      <Box className="h-4 w-4" />
                    )}
                    {aircraft.capacity}
                  </span>
                </CardTitle>
                <CardDescription className="text-primary/80">{aircraft.model}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{aircraft.description}</p>
                <Button
                  onClick={() => navigate(`/aircraft/${aircraft.id}`)}
                  variant="outline"
                  className="w-full border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary"
                >
                  View Aircraft
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            className="bg-gradient-accent text-primary-foreground hover:shadow-glow transition-all duration-300"
          >
            View Full Fleet
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Fleet;
