import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">India's Next-Gen Safety Solution</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                FARISHTE
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-4xl font-semibold text-foreground/90">
              Your AI Guardian Angel on the Road
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              AI-powered safety app that detects accidents, predicts risks, and connects you to the nearest help—saving lives one alert at a time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-lg group">
                Join Beta Program
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg">
                Watch Demo
              </Button>
            </div>
            
            <div className="flex gap-8 justify-center lg:justify-start text-center">
              <div>
                <div className="text-3xl font-bold text-primary">1.5L+</div>
                <div className="text-sm text-muted-foreground">Annual Deaths</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">4 min</div>
                <div className="text-sm text-muted-foreground">1 Death Every</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-success">300M+</div>
                <div className="text-sm text-muted-foreground">Potential Users</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-2xl opacity-20 animate-pulse" />
            <img 
              src={heroImage} 
              alt="FARISHTE Safety App on smartphone showing emergency alerts" 
              className="relative rounded-3xl shadow-2xl w-full max-w-2xl mx-auto transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
