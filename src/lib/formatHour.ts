// Relógio de 12 horas com o sufixo de cada idioma: 17 -> "5 PM" ou "5 p.m."
export const to12h = (hour: number, am: string, pm: string) =>
  `${hour % 12 || 12} ${hour < 12 ? am : pm}`;
