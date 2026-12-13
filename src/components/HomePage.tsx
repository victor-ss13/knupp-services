import { About } from "@/components/About/About";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Reviews } from "@/components/Reviews/Reviews";
import { ServiceArea } from "@/components/ServiceArea/ServiceArea";
import { Services } from "@/components/Services/Services";
import { Work } from "@/components/Work/Work";
import type { Dictionary } from "@/i18n/en";

// A home inteira, a mesma para todos os idiomas: cada rota só entrega o dicionário
export function HomePage({ dict }: { dict: Dictionary }) {
  const { common } = dict;

  return (
    // <> </> é um Fragment: agrupa sem criar elemento, como o <ng-container>
    <>
      <Header t={dict.header} />
      <main id="main">
        <Hero t={dict.hero} common={common} />
        <Work t={dict.work} common={common} />
        <Services t={dict.services} />
        <Reviews t={dict.reviews} common={common} />
        <About t={dict.about} />
        <ServiceArea t={dict.serviceArea} common={common} />
        <Contact t={dict.contact} common={common} />
      </main>
      <Footer t={dict.footer} common={common} />
      <RevealOnScroll />
    </>
  );
}
