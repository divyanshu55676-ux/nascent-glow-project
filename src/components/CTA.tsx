import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const CTA = () => {
  const demoUrl = "https://youtube.com/shorts/Z9BZ-BpUBxc";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-glow to-accent py-16 md:py-20">
      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-4xl space-y-7 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-5xl">
            Interested in Testing FARISHTE?
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-primary-foreground/90 md:text-xl">
            See the current Android prototype and follow its testing progress.
          </p>

          <Button asChild variant="secondary" size="lg" className="group h-12 px-7 text-base">
            <a href={demoUrl} target="_blank" rel="noreferrer">
              <Play className="h-5 w-5" />
              Watch Demo
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>

          <p className="text-sm text-primary-foreground/90">
            <span className="font-semibold">FARISHTE</span> — दिल से बुलाया, फरिश्ता आया
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
