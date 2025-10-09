import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, Clock, AlertCircle, Radio, Headphones } from "lucide-react";
import aiSafetyIcon from "@/assets/ai-safety-icon.jpg";
import communityIcon from "@/assets/community-icon.jpg";
import goldenHourIcon from "@/assets/golden-hour-icon.jpg";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Drunk & Sleep Alert",
      description: "AI predicts drowsiness and abnormal driving patterns, automatically triggering SOS alerts",
      color: "text-primary",
      bgColor: "bg-primary/10",
      image: aiSafetyIcon,
    },
    {
      icon: AlertCircle,
      title: "Crash Sense",
      description: "Instant accident detection with automatic SOS and live location sharing to emergency contacts",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Users,
      title: "Emergency Crowd Responder",
      description: "Notifies nearest FARISHTE users instantly for the fastest community-driven help",
      color: "text-success",
      bgColor: "bg-success/10",
      image: communityIcon,
    },
    {
      icon: Radio,
      title: "Community Radar",
      description: "Real-time alerts about unsafe drivers in your vicinity—see risks before they reach you",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Clock,
      title: "Golden Hour AI",
      description: "Step-by-step CPR and emergency guidance to maximize survival during critical first moments",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      image: goldenHourIcon,
    },
    {
      icon: Headphones,
      title: "Drive Mode + Voice Reply",
      description: "Distraction-free ride with hands-free voice responses for calls and messages",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full border border-success/20">
            <Brain className="w-5 h-5 text-success" />
            <span className="text-sm font-semibold text-success">AI-Powered Protection</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold">
            Your Guardian Angel Features
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Phase 1 MVP: Essential AI features that save lives, detect dangers, and connect communities
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:border-primary/50 transition-all hover:shadow-xl group overflow-hidden">
              <CardContent className="p-6 space-y-4">
                {feature.image ? (
                  <div className="relative w-16 h-16 mb-4">
                    <img 
                      src={feature.image} 
                      alt={`${feature.title} icon`}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                )}
                
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
