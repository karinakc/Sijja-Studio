import { useReveal } from "@/hooks/use-reveal";
import { Navbar } from "@/components/sijja/Navbar";
import { Hero } from "@/components/sijja/Hero";
import { Services } from "@/components/sijja/Services";
import { About } from "@/components/sijja/About";
import { Courses } from "@/components/sijja/Courses";
import { Gallery } from "@/components/sijja/Gallery";
import { Testimonials } from "@/components/sijja/Testimonials";
import { Contact } from "@/components/sijja/Contact";
import { LocationMap } from "@/components/sijja/LocationMap";
import { Footer } from "@/components/sijja/Footer";
import { ScrollToTop } from "@/components/sijja/ScrollToTop";
import { useEffect } from "react";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Sijja Makeup Studio & Training Center · Bhaktapur";
    const ensureMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };
    ensureMeta(
      "description",
      "Sijja Makeup Studio & Training Center in Bhaktapur — bridal couture, editorial makeup, and a refined professional beauty academy."
    );
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
         <About />
      <Services />
   
      <Courses />
      <Gallery />
      <Testimonials />
      <Contact />
      <LocationMap />
      <Footer />
      <ScrollToTop />
    </main>
  );
};

export default Index;
