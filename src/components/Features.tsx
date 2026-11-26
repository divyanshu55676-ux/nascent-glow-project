import { Card, CardContent } from "@/components/ui/card";
import { Activity, AlertCircle, Brain, MapPin, Radio, Users } from "lucide-react";

const Features = () => {
  const currentlyTesting = [
    {
      icon: MapPin,
      title: "Speed-breaker and pothole detection",
      description: "Testing smartphone GPS, accelerometer and gyroscope signals for road events.",
    },
    {
      icon: Radio,
      title: "In-app road-event tagging",
      description: "Tag real speed breakers and potholes during rides.",
    },
    {
      icon: Activity,
      title: "Detection comparison",
      description: "Compare detected events with rider tags: true positives, false positives and false negatives.",
    },
  ];

  const planned = [
    { icon: AlertCircle, title: "Advance speed-breaker alert", description: "About 300 m ahead." },
    { icon: Radio, title: "Rider Network / Community Radar", description: "A planned community view for riders." },
    { icon: AlertCircle, title: "Accident detection", description: "Not built yet." },
    { icon: Brain, title: "Drowsy-driving alerts", description: "Not built yet." },
    { icon: Users, title: "Community rescue support", description: "Not built yet." },
  ];

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-4 py-2">
            <Activity className="h-5 w-5 text-success" />
            <span className="text-sm font-semibold text-success">Prototype Progress</span>
          </div>

          <h2 className="text-3xl font-bold md:text-5xl">
            What FARISHTE is working on
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Current testing is separated from ideas that have not been built yet.
          </p>
        </div>

        <section aria-labelledby="currently-testing" className="mb-14">
          <div className="mb-6 flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 id="currently-testing" className="text-2xl font-bold">Currently Testing</h3>
            <span className="text-sm text-muted-foreground">Android prototype</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {currentlyTesting.map((feature) => (
              <Card key={feature.title} className="border-border transition-colors hover:border-primary/50">
                <CardContent className="space-y-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold leading-snug">{feature.title}</h4>
                  <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="planned-features">
          <div className="mb-6 flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 id="planned-features" className="text-2xl font-bold">Planned (Not Built Yet)</h3>
            <span className="text-sm text-muted-foreground">Future ideas</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {planned.map((feature) => (
              <Card key={feature.title} className="border-border bg-muted/40">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                      Planned
                    </span>
                  </div>
                  <h4 className="text-lg font-bold leading-snug">{feature.title}</h4>
                  <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Features;
