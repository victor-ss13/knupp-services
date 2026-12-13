type BrandMarkProps = {
  className?: string; // tamanho e cor vêm de quem usa
};

// Marca "K" da Knupp: régua à esquerda, braço serrilhado e contorno fino.
// Redesenhada em vetor a partir do selo da empresa. Decorativa: o nome vem em texto ao lado.
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      className={className}
      viewBox="40 85 1870 1345"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={14} // reforça os traços finos em tamanho pequeno
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Moldura: barra do topo, régua, haste e contorno com a cauda */}
      <path d="M247 93H1510L992 567L1640 1240Q1760 1350 1900 1420Q1690 1360 1560 1285L940 588L1425 122H708V1288H1230Q1440 1290 1575 1345H485L560 1315Q608 1300 610 1270V122H358V1242H485Q260 1340 50 1375Q250 1290 305 1242Q308 1235 308 1215V150Q308 118 247 117Z" />
      {/* Riscos da régua */}
      <path d="M340 168H448V188H340ZM340 248H448V268H340ZM340 336H448V356H340ZM340 435H448V455H340ZM340 547H448V567H340ZM340 645H448V665H340ZM340 748H448V768H340ZM340 858H448V878H340ZM340 962H448V982H340ZM340 1058H448V1078H340ZM340 1150H448V1170H340Z" />
      {/* Braço serrilhado */}
      <path d="M680 512L1085 126H1310Q1315 138 1338 138Q1300 172 1210 172L1245 190Q1190 222 1128 243L1158 253Q1100 300 1045 315L1090 328Q1040 375 972 383L1008 388Q950 440 895 462L928 468Q875 520 812 540L855 545Q800 610 712 656Z" />
      {/* Perna */}
      <path d="M680 592L706 620L1238 1272H1075L680 825Z" />
    </svg>
  );
}
