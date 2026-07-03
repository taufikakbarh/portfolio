import LoadingProvider from "@/components/LoadingProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Workflow from "@/components/Workflow";
import Work from "@/components/Work";
import Services from "@/components/Services";
import StackGraph from "@/components/StackGraph";
import StackChangelog from "@/components/StackChangelog";
import Experience from "@/components/Experience";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <LoadingProvider>
      <SmoothScroll />
      <main className="bg-paper min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Workflow />
        <Work />
        <Services />
        {/* TEMP: comparing stack options — graph (D) vs changelog (E).
            TechStack.tsx still holds option B (editor); option A (table) is at 14c397d. */}
        <StackGraph />
        <StackChangelog />
        <Experience />
        <FAQ />
        <Contact />
      </main>
    </LoadingProvider>
  );
}
