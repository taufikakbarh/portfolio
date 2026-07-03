import LoadingProvider from "@/components/LoadingProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Workflow from "@/components/Workflow";
import Work from "@/components/Work";
import Services from "@/components/Services";
import StackChangelog from "@/components/StackChangelog";
import ExperienceStack from "@/components/ExperienceStack";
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
        <StackChangelog />
        <ExperienceStack />
        <FAQ />
        <Contact />
      </main>
    </LoadingProvider>
  );
}
