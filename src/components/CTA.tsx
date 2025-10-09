import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const CTA = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Welcome to FARISHTE! 🎉",
        description: "You've been added to our beta program waitlist. We'll notify you soon!",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary-glow to-accent relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Join the Safety Revolution
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90">
            Be among the first to experience AI-powered road safety. Join our beta program and help us save lives.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-12 h-14 text-lg bg-white/95 backdrop-blur border-white/50"
              />
            </div>
            <Button 
              type="submit" 
              variant="secondary" 
              size="lg" 
              className="h-14 px-8 text-lg group"
            >
              Join Beta
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20 max-w-2xl mx-auto">
            <div className="text-white">
              <div className="text-3xl font-bold">Free</div>
              <div className="text-sm text-white/80">Beta Access</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-sm text-white/80">AI Protection</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm text-white/80">Privacy Safe</div>
            </div>
          </div>
          
          <p className="text-white/80 text-sm">
            <span className="font-semibold">FARISHTE</span> — फ़रिश्ता aapki jaan bachane ke liye hamesha taiyar
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
