import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import ServicesStrip from "@/components/ServicesStrip";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const Index = () => (
  <PageTransition>
    <Navbar />
    <Hero />
    <Stats />
    <WhyChooseUs />
    <ServicesStrip />
    <Testimonials />
    <CTABanner />
    <Footer />
  </PageTransition>
);

export default Index;
