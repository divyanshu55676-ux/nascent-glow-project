import { Card, CardContent } from "@/components/ui/card";
import { Heart, TrendingUp, Globe, Shield, DollarSign } from "lucide-react";

const Impact = () => {
  const impacts = [
    {
      icon: Heart,
      title: "Lives Saved",
      description: "AI detects crashes and drowsy driving; community rescue ensures faster help arrives",
      color: "text-destructive",
    },
    {
      icon: Shield,
      title: "Essential Solution",
      description: "Protects riders, drivers, truckers, and families in one unified ecosystem",
      color: "text-primary",
    },
    {
      icon: TrendingUp,
      title: "Social Change",
      description: "Gamified driving builds safer habits across millions of users nationwide",
      color: "text-success",
    },
    {
      icon: Globe,
      title: "Scalable Potential",
      description: "Designed for national adoption with global expansion capabilities",
      color: "text-accent",
    },
    {
      icon: DollarSign,
      title: "Economic Relief",
      description: "Reduces medical costs, insurance claims, and productivity losses from accidents",
      color: "text-primary",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-success/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-success/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full border border-success/20">
            <Heart className="w-5 h-5 text-success" />
            <span className="text-sm font-semibold text-success">Making a Difference</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold">
            The FARISHTE Impact
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            More than an app—it's a movement to transform India's roads into safer spaces for everyone
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {impacts.map((impact, index) => (
            <Card key={index} className="border-border hover:border-success/50 transition-all hover:shadow-xl group bg-card/80 backdrop-blur">
              <CardContent className="p-8 space-y-4">
                <div className={`w-14 h-14 bg-background rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                  <impact.icon className={`w-7 h-7 ${impact.color}`} />
                </div>
                
                <h3 className="text-2xl font-bold">{impact.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{impact.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <blockquote className="text-2xl md:text-3xl font-semibold italic text-primary">
            "दिल से बुलाया, फरिश्ता आया"
          </blockquote>
          <p className="text-lg text-muted-foreground mt-2">
            Called from the heart, the angel came
          </p>
        </div>
      </div>
    </section>
  );
};

export default Impact;
