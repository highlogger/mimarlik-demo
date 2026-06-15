import HeroSection from '@/components/home/HeroSection';
import ProjectShowcase from '@/components/home/ProjectShowcase';
import ServicesGrid from '@/components/home/ServicesGrid';
import StatsCounter from '@/components/home/StatsCounter';
import AboutPreview from '@/components/home/AboutPreview';
import CtaSection from '@/components/home/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectShowcase />
      <AboutPreview />
      <ServicesGrid />
      <StatsCounter />
      <CtaSection />
    </>
  );
}
