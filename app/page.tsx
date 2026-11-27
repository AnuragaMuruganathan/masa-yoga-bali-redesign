import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Programs } from "@/sections/Programs";
import { YACEP } from "@/sections/YACEP";
import { Schedule } from "@/sections/Schedule";
import { Gallery } from "@/sections/Gallery";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Programs />
      <YACEP />
      <Schedule />
      <Gallery />
      <div className="contact-footer-frame">
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
