import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Work } from "@/components/Work/Work";
import { Services } from "@/components/Services/Services";
import { Reviews } from "@/components/Reviews/Reviews";
import { About } from "@/components/About/About";
import { ServiceArea } from "@/components/ServiceArea/ServiceArea";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function Home() {
  return (
    // <> </> é um Fragment: agrupa sem criar elemento, como o <ng-container>
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Reviews />
        <About />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
