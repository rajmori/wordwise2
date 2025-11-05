import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuoteCarousel from "@/components/QuoteCarousel";
import WhyVerbsMatter from "@/components/WhyVerbsMatter";
import VerbPlayground from "@/components/VerbPlayground";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <QuoteCarousel />
        <WhyVerbsMatter />
        <VerbPlayground />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
