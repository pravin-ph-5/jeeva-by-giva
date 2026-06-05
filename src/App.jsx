import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import WhyNow from "./components/WhyNow";
import JewelryShowcase from "./components/JewelryShowcase";
import AIStylist from "./components/AIStylist";
import Collections from "./components/Collections";
import GrowthFlywheel from "./components/GrowthFlywheel";
import Roadmap from "./components/Roadmap";
import WhyGiva from "./components/WhyGiva";
import CTA from "./components/CTA";

export default function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <Problem />
        <WhyNow />
        <JewelryShowcase />
        <AIStylist />
        <Collections />
        <GrowthFlywheel />
        <Roadmap />
        <WhyGiva />
        <CTA />
      </main>

      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">
        Built by Pravin Kumar • Product Concept for GIVA
      </footer>
    </div>
  );
}