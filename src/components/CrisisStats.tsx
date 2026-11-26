import { AlertTriangle } from "lucide-react";

const CrisisStats = () => {
  const stats = [
    { value: "1.73 lakh", label: "road accident deaths in India (2023)" },
    { value: "Every 3 min", label: "roughly one road death (2023)" },
    { value: "45%", label: "share of road deaths that were two-wheeler users (2023)" },
  ];

  return (
    <section className="relative overflow-hidden bg-destructive/5 py-16 md:py-20">
      <div className="container relative z-10 mx-auto px-4">
        <div className="mb-12 space-y-4 text-center md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/10 px-4 py-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <span className="text-sm font-semibold text-destructive">India · 2023</span>
          </div>

          <h2 className="text-3xl font-bold md:text-5xl">
            India's Road Safety Emergency
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            These figures describe the scale of road deaths and the share involving two-wheeler users.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {stats.map((stat) => (
            <div key={stat.value} className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-destructive/50 md:p-8">
              <div className="mb-3 text-3xl font-bold text-destructive md:text-4xl">
                {stat.value}
              </div>
              <div className="text-base font-medium leading-relaxed text-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-4xl space-y-4 text-center">
          <a
            className="text-sm text-primary underline underline-offset-4"
            href="https://www.newslaundry.com/2025/11/10/more-two-wheelers-gig-workers-under-pressure-in-india-9-bike-riders-die-every-hour"
            target="_blank"
            rel="noreferrer"
          >
            Source: Newslaundry
          </a>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Riders I spoke with mentioned blind turns, poorly visible speed breakers and road-crossing risks.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CrisisStats;
