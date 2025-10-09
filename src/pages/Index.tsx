import Hero from "@/components/Hero";
import CrisisStats from "@/components/CrisisStats";
import Features from "@/components/Features";
import Impact from "@/components/Impact";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <CrisisStats />
      <Features />
      <Impact />
      <CTA />
      
      {/* Footer */}
      <footer className="py-8 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2025 FARISHTE. Built with ❤️ to save lives on Indian roads.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Presented by Divyanshu Patel
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
