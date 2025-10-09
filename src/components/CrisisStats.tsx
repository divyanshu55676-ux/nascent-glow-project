import { AlertTriangle } from "lucide-react";

const CrisisStats = () => {
  const stats = [
    { value: "1.5-2L Cr", label: "Economic Loss Yearly", detail: "~3% of GDP" },
    { value: "70%", label: "Victims Aged 18-35", detail: "Young workforce lost" },
    { value: "45%", label: "Two-Wheeler Deaths", detail: "Due to no helmet" },
    { value: "15%", label: "Crashes Involve", detail: "Alcohol/Fatigue" },
    { value: "50%", label: "Survival Drop", detail: "If help delayed" },
    { value: "0%", label: "Citizen Reporting", detail: "No alert system exists" },
  ];

  return (
    <section className="py-20 bg-destructive/5 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 rounded-full border border-destructive/20">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <span className="text-sm font-semibold text-destructive">The Crisis We're Solving</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold">
            India's Road Safety Emergency
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every 4 minutes, a life is lost on Indian roads. Unsafe behaviors go unnoticed, help arrives too late, and millions witness accidents without a way to alert authorities.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-card p-6 rounded-xl border border-border hover:border-destructive/50 transition-all hover:shadow-lg group"
            >
              <div className="text-3xl md:text-4xl font-bold text-destructive mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-muted-foreground">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CrisisStats;
