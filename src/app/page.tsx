import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Work } from "@/components/Work/Work";

export default function Home() {
  return (
    // <> </> é um Fragment: agrupa sem criar elemento, como o <ng-container>
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
      </main>
    </>
  );
}
