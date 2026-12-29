import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/absoluteUrl";

const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const hour = (value: number) => `${String(value).padStart(2, "0")}:00`;

// Dados da empresa para o Google (schema.org), só com o que já está na página.
// - Sem nota nem avaliações: o Google não aceita as da própria empresa neste formato
// - Endereço só com estado e país: o perfil do Google não mostra endereço
// - HomeAndConstructionBusiness, e não GeneralContractor, que sugeriria licença de obra
export const businessJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: absoluteUrl("/"),
  telephone: site.phone.href.replace("tel:", ""),
  image: absoluteUrl("/images/knupp-share.jpg"),
  address: { "@type": "PostalAddress", addressRegion: "FL", addressCountry: "US" },
  areaServed: "South Florida",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: WEEK,
    opens: hour(site.hours.opens),
    closes: hour(site.hours.closes),
  },
  sameAs: [site.instagram.href, site.google.href],
});
