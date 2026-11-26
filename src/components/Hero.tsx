import { Button } from "@/components/ui/button";
import { Activity, ArrowRight } from "lucide-react";
import logo from "@/assets/farishte-logo.png.asset.json";

const demoUrl = "https://youtube.com/shorts/Z9BZ-BpUBxc";

const Hero = () => {
  return (
    <section className="relative flex min-h-[82svh] items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="container relative z-10 mx-auto px-4 py-14 md:py-20">
        <div className="mx-auto max-w-4xl space-y-7 text-center">
          <div className="flex flex-col items-center gap-3">
            <img
              src={logo.url}
              alt="FARISHTE road safety logo"
              className="h-20 w-20 rounded-2xl border border-border shadow-lg"
            />
            <span className="text-sm font-bold tracking-[0.18em] text-primary">FARISHTE</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-primary">
            <Activity className="h-4 w-4" />
            <span className="text-sm font-semibold">Prototype in Testing</span>
          </div>

          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-6xl">
            FARISHTE: Road Safety for Two-Wheeler Riders
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            An Android app prototype being tested to detect speed breakers and potholes using smartphone sensors.
          </p>

          <Button asChild variant="hero" size="lg" className="group h-12 px-7 text-base">
            <a href={demoUrl} target="_blank" rel="noreferrer">
              Watch Demo
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
