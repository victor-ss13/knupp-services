import { businessJsonLd } from "@/lib/businessJsonLd";

// Dados da empresa para os buscadores; não aparece na tela
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // "<" escapado: nenhum texto consegue fechar o <script>
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c"),
      }}
    />
  );
}
