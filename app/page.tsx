import { HeroSection } from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServiceSection from "@/components/ServiceSection";
export default function Home() {
  return (
    <div>
      <main>
        <HeroSection />
        <AboutSection />
        <ServiceSection />
      </main>
    </div>
  );
}
