import { Header } from "@/components/Header/Header";

export default function Home() {
  return (
    // <> </> é um Fragment: agrupa sem criar elemento, como o <ng-container>
    <>
      <Header />
      {/* Sem .container: o hero (próximo bloco) vai de ponta a ponta */}
      <main id="main" />
    </>
  );
}
