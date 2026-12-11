import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import OpenSource from "@/components/OpenSource";
import MoreWork from "@/components/MoreWork";
import About from "@/components/About";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Teaching from "@/components/Teaching";
import StartProject from "@/components/StartProject";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

// Order: strongest, checkable work first, then who I am and what I offer,
// then proof from clients, then ways to get in touch.
export default function Home() {
  return (
    <>
      <Nav />
      <div className="w-full overflow-x-clip">
        <main className="w-full">
          <Hero />
          <FeaturedWork />
          <OpenSource />
          <MoreWork />
          <About />
          <Services />
          <Experience />
          <Skills />
          <Testimonials />
          <Teaching />
          <StartProject />
        </main>
        <Contact />
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}
