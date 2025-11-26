import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Users, Zap, Gauge, Wifi, Users2, Utensils } from "lucide-react";
import helicopterImg from "@/assets/helicopter.jpg";
import caravanImg from "@/assets/caravan.jpg";
import privateJetImg from "@/assets/private-jet.jpg";
import regionalJetImg from "@/assets/regional-jet.jpg";
import cargoPlaneImg from "@/assets/cargo-plane.jpg";

const aircraftData: { [key: string]: any } = {
  "executive-helicopters": {
    name: "Executive Helicopters",
    model: "Various Models (Sikorsky, Airbus H125)",
    image: helicopterImg,
    category: "Rotorcraft",
    description: "State-of-the-art helicopters perfect for quick urban transfers, corporate travel, and scenic tours.",
    specs: {
      capacity: "4-8 passengers",
      cruiseSpeed: "150-180 km/h",
      range: "400-600 km",
      maxAltitude: "5,500 m",
      engines: "Twin turbine engines"
    },
    amenities: [
      "Leather interior seating",
      "Sound-proofing cabin",
      "Advanced avionics",
      "Climate control",
      "Emergency evacuation systems",
      "Medical-grade oxygen systems"
    ],
    use_cases: [
      "Corporate executive transfers",
      "VIP airport transfers",
      "Emergency medical evacuations",
      "Scenic and photographic tours",
      "Remote site access",
      "Offshore operations support"
    ],
    costPerHour: "$3,000 - $4,500",
    idealFor: "Speed-focused business travel and scenic experiences"
  },
  "cessna-caravan": {
    name: "Cessna Caravan",
    model: "208B Grand Caravan EX",
    image: caravanImg,
    category: "Turboprop Workhorse",
    description: "Versatile and reliable turboprop aircraft ideal for cargo operations, passenger flights to remote destinations, and specialized missions.",
    specs: {
      capacity: "9-14 passengers or 1,600 kg cargo",
      cruiseSpeed: "220 km/h",
      range: "1,200 km",
      maxAltitude: "5,180 m",
      engines: "Single turboprop engine"
    },
    amenities: [
      "Comfortable seating arrangement",
      "Large cargo door for freight",
      "Advanced autopilot systems",
      "High-altitude capability",
      "STOL (Short Take-Off & Landing) capability",
      "Optional floats for water operations"
    ],
    use_cases: [
      "Remote community supply missions",
      "Wildlife research expeditions",
      "Time-sensitive cargo delivery",
      "Tourism to unprepared airfields",
      "Missionary and humanitarian work",
      "Mining and exploration support"
    ],
    costPerHour: "$2,500 - $3,500",
    idealFor: "Versatile operations requiring reliability and unprepared airfield access"
  },
  "private-jets": {
    name: "Private Jets",
    model: "Light to Midsize (Citation, Learjet, Hawker)",
    image: privateJetImg,
    category: "Luxury Business Jets",
    description: "Premium business jets offering unmatched comfort, speed, and range for executive travel and luxury charters.",
    specs: {
      capacity: "6-12 passengers",
      cruiseSpeed: "750 km/h",
      range: "3,500-5,500 km",
      maxAltitude: "12,500 m",
      engines: "Twin jet engines"
    },
    amenities: [
      "Fully enclosed cabin with luxury interior",
      "Gourmet galley kitchen",
      "Lavatory facilities",
      "High-speed Wi-Fi and connectivity",
      "Entertainment systems",
      "Lie-flat sleeping configurations available"
    ],
    use_cases: [
      "Executive business travel",
      "International conferences and events",
      "Luxury vacation charters",
      "Celebrity and VIP transport",
      "Time-critical business missions",
      "Multi-city business itineraries"
    ],
    costPerHour: "$5,000 - $8,000",
    idealFor: "Premium corporate travel and luxury charters requiring speed and comfort"
  },
  "regional-jets": {
    name: "Regional Jets",
    model: "CRJ Series (50-100 seat configurations)",
    image: regionalJetImg,
    category: "High-Capacity Jets",
    description: "Efficient regional aircraft perfect for scheduled services and group charters across East Africa.",
    specs: {
      capacity: "50-100 passengers",
      cruiseSpeed: "780 km/h",
      range: "3,000 km",
      maxAltitude: "12,500 m",
      engines: "Twin jet engines"
    },
    amenities: [
      "Standard economy seating",
      "Business class cabin options",
      "Overhead luggage compartments",
      "Onboard catering service",
      "Entertainment systems",
      "Wheelchair accessible facilities"
    ],
    use_cases: [
      "Group charters and team travel",
      "Scheduled regional services",
      "Conference and event transport",
      "Tour operator partnerships",
      "Corporate team relocations",
      "Emergency response missions"
    ],
    costPerHour: "$6,000 - $9,000",
    idealFor: "Group travel and regional scheduled operations"
  },
  "cargo-aircraft": {
    name: "Cargo Aircraft",
    model: "Boeing 737F or equivalent",
    image: cargoPlaneImg,
    category: "Freight Specialist",
    description: "High-capacity dedicated cargo aircraft for heavy freight, logistics operations, and time-critical shipments.",
    specs: {
      capacity: "18-20 tons payload",
      cruiseSpeed: "780 km/h",
      range: "4,000 km",
      maxAltitude: "11,000 m",
      engines: "Twin turbofan engines"
    },
    amenities: [
      "Full cargo loading door",
      "Advanced climate control",
      "Specialized tie-down systems",
      "Real-time cargo monitoring",
      "Temperature-controlled compartments",
      "Pallet position tracking"
    ],
    use_cases: [
      "Heavy cargo and freight transport",
      "Just-in-time manufacturing support",
      "Pharmaceutical and medical shipments",
      "Perishable goods delivery",
      "Humanitarian emergency relief",
      "Export-import logistics"
    ],
    costPerHour: "$8,000 - $12,000",
    idealFor: "Large-scale cargo operations and logistics-intensive missions"
  }
};

const AircraftDetail = () => {
  const { aircraftId } = useParams<{ aircraftId: string }>();
  const navigate = useNavigate();
  
  const aircraft = aircraftData[aircraftId || ""];

  if (!aircraft) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Aircraft not found</h1>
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
            onClick={() => navigate("/#fleet")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Fleet
          </button>
          <div className="max-w-4xl">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/20 border border-primary/40 mb-4">
              <span className="text-primary text-sm font-semibold">{aircraft.category}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">{aircraft.name}</h1>
            <p className="text-xl text-primary font-semibold">{aircraft.model}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Image */}
          <div className="relative h-96 rounded-xl overflow-hidden">
            <img
              src={aircraft.image}
              alt={aircraft.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>

          {/* Description */}
          <Card className="bg-card border-border/50">
            <CardHeader>
              <CardTitle>About This Aircraft</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground leading-relaxed">{aircraft.description}</p>
            </CardContent>
          </Card>

          {/* Specifications */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(aircraft.specs).map(([key, value]) => (
                <Card key={key} className="bg-card border-border/50">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground capitalize mb-2">
                      {key.replace(/_/g, " ")}
                    </p>
                    <p className="text-lg font-semibold text-foreground">{value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Amenities & Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aircraft.amenities.map((amenity: string, idx: number) => (
                <Card key={idx} className="bg-card border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <p className="text-foreground">{amenity}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Ideal For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aircraft.use_cases.map((useCase: string, idx: number) => (
                <Card key={idx} className="bg-card border-border/50 hover:shadow-premium transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-foreground">{useCase}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Operating Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary mb-2">{aircraft.costPerHour}</p>
                <p className="text-muted-foreground text-sm">Per flight hour plus fuel surcharges</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Best Suited For</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground font-semibold">{aircraft.idealFor}</p>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="pt-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Interested in This Aircraft?</h3>
              <p className="text-muted-foreground mb-6">
                Contact our team to charter this aircraft or get more details about availability and pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => navigate("/booking")}
                  size="lg"
                  className="bg-gradient-accent text-primary-foreground hover:shadow-glow transition-all duration-300"
                >
                  Book This Aircraft
                </Button>
                <Button 
                  onClick={() => navigate("/#fleet")}
                  size="lg"
                  variant="outline"
                  className="border-primary/50"
                >
                  View Other Aircraft
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AircraftDetail;
