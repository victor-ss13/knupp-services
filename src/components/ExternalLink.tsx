import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  className?: string; // o estilo vem de quem usa (cada link tem o seu visual)
  children: ReactNode; // o conteúdo do link, como <ng-content>
  newTabLabel: string; // aviso para o leitor de tela
};

// Link para fora do site: abre em nova aba e avisa o leitor de tela.
// Server Component: nenhum JS vai para o navegador.
export function ExternalLink({ href, className, children, newTabLabel }: ExternalLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {newTabLabel}</span>
    </a>
  );
}
