import { Hero } from "@/components/sections/hero";
import { WorksPreview } from "@/components/sections/works-preview";
import { WhySection } from "@/components/sections/why-section";
import { ContactCTA } from "@/components/sections/contact-cta";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <Hero />
      <WorksPreview />
      <WhySection />
      <ContactCTA />
    </div>
  );
}
