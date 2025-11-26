import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Plane } from "lucide-react";

const BookingSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Reserve Your <span className="text-transparent bg-clip-text bg-gradient-accent">Flight</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Quick and easy charter booking
            </p>
          </div>

          <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 backdrop-blur-sm shadow-premium">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="origin" className="text-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Origin
                </Label>
                <Select>
                  <SelectTrigger id="origin" className="bg-background/50 border-border">
                    <SelectValue placeholder="Select departure" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="nairobi">Nairobi (Wilson)</SelectItem>
                    <SelectItem value="mombasa">Mombasa</SelectItem>
                    <SelectItem value="kisumu">Kisumu</SelectItem>
                    <SelectItem value="eldoret">Eldoret</SelectItem>
                    <SelectItem value="malindi">Malindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination" className="text-foreground flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" />
                  Destination
                </Label>
                <Select>
                  <SelectTrigger id="destination" className="bg-background/50 border-border">
                    <SelectValue placeholder="Select arrival" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="nairobi">Nairobi (Wilson)</SelectItem>
                    <SelectItem value="mombasa">Mombasa</SelectItem>
                    <SelectItem value="kisumu">Kisumu</SelectItem>
                    <SelectItem value="masai-mara">Masai Mara</SelectItem>
                    <SelectItem value="lamu">Lamu</SelectItem>
                    <SelectItem value="samburu">Samburu</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Date
                </Label>
                <Input 
                  id="date" 
                  type="date" 
                  className="bg-background/50 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Time
                </Label>
                <Input 
                  id="time" 
                  type="time" 
                  className="bg-background/50 border-border"
                />
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full bg-gradient-accent text-primary-foreground hover:shadow-glow transition-all duration-300 hover:scale-[1.02]"
            >
              <Plane className="mr-2 h-5 w-5" />
              Reserve Flight
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-4">
              Our team will contact you within 2 hours to confirm details
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
