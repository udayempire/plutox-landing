import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ValueProps from "./components/ValueProps";
import HowItWorks from "./components/HowItWorks";
import DualValue from "./components/DualValue";
import WaitlistCTA from "./components/WaitlistCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="noise-overlay">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <HowItWorks />
        <DualValue />
        <WaitlistCTA />
      </main>
      <Footer />
    </div>
  );
}
