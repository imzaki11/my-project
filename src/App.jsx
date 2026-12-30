import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Benefits from "./sections/Benefits";
import Showcase from "./sections/Showcase";
import Testimonials from "./sections/Testimonials";
import Pricing from "./sections/Pricing";
import FAQ from "./sections/FAQ";
import CTA from "./sections/CTA";
 
export default function App() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <Showcase />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
       
      </main>
      <Footer />
    </div>
  );
}
