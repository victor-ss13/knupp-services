"use client"; // roda no navegador (precisa de window e do DOM)

import { useEffect } from "react";

// Revela, uma única vez, os elementos marcados com data-reveal.
// Não desenha nada: só muda o atributo data-reveal-state (o visual fica no CSS).
export function RevealOnScroll() {
  // useEffect com [] ≈ ngAfterViewInit; o return dele ≈ ngOnDestroy
  useEffect(() => {
    // Quem pediu menos movimento: não faz nada, tudo continua visível
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Só o que está abaixo da tela; o que já aparece nunca é escondido
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter((el) => el.getBoundingClientRect().top >= window.innerHeight);

    const show = (el: HTMLElement) => {
      observer.unobserve(el); // anima uma vez só

      const reveal = () => {
        el.dataset.revealState = "visible";
      };

      // Foto ainda baixando: espera, senão o fade acontece numa moldura vazia
      const img = el.querySelector("img");
      if (img && !img.complete) {
        img.addEventListener("load", reveal, { once: true });
        img.addEventListener("error", reveal, { once: true }); // nunca fica escondido
      } else {
        reveal();
      }
    };

    // O navegador avisa quando um elemento observado entra na área visível
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target as HTMLElement);
        });
      },
      // Área 10% menor embaixo: dispara um pouco acima da borda da tela
      { rootMargin: "0px 0px -10% 0px" },
    );

    // Tab num link ainda escondido: mostra o bloco na hora
    const handleFocus = (event: FocusEvent) => {
      const hidden = (event.target as HTMLElement).closest<HTMLElement>(
        '[data-reveal-state="hidden"]',
      );
      if (hidden) show(hidden);
    };
    document.addEventListener("focusin", handleFocus);

    targets.forEach((el) => {
      el.dataset.revealState = "hidden";
      observer.observe(el);
    });

    // Limpeza: desliga tudo e não deixa nada escondido
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", handleFocus);
      targets.forEach((el) => delete el.dataset.revealState);
    };
  }, []);

  return null; // nenhum HTML
}
