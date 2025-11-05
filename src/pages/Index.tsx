import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Hassan Elahi - Full Stack Developer & AI Specialist";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Hassan Elahi - Professional Full Stack Developer, Agentic AI Developer, Video Editor, and Graphic Designer. Specializing in AI solutions, web development, and creative content."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
