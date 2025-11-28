import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { WhyChoose } from "@/components/WhyChoose";
import { CTASection } from "@/components/CTASection";
import { CourseModules } from "@/components/CourseModules";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <WhyChoose />
      <CTASection />
      <CourseModules />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  );
};

export default Index;
