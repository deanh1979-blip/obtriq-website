import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SourceStrip from "./components/SourceStrip";
import ScreenshotShowcase from "./components/ScreenshotShowcase";
import ResearchFlow from "./components/ResearchFlow";
import WhyObtriq from "./components/WhyObtriq";
import ObtriqAdvantage from "./components/ObtriqAdvantage";
import AskObtriq from "./components/AskObtriq";
import AboutSection from "./components/AboutSection";
import PricingSection from "./components/PricingSection";
import LearnSection from "./components/LearnSection";
import LaunchStatus from "./components/LaunchStatus";
import FAQSection from "./components/FAQSection";
import WaitlistSection from "./components/WaitlistSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-[#0f172a]">
      <Navbar />
      <Hero />
      <SourceStrip />
      <ScreenshotShowcase />
      <ResearchFlow />
      <WhyObtriq />
      <ObtriqAdvantage />
      <AskObtriq />
      <AboutSection />
      <PricingSection />
      <LearnSection />
      <LaunchStatus />
      <FAQSection />
      <WaitlistSection />
      <Footer />
    </main>
  );
}