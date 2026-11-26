import Hero from "@/components/Hero";
import CrisisStats from "@/components/CrisisStats";
import Features from "@/components/Features";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <CrisisStats />
      <Features />
      <CTA />
      
      <footer className="py-8 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            ©️ 2025–2026 FARISHTE. A personal project by Divyanshu Patel.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
