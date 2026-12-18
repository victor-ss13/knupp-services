import { describe, expect, it } from "vitest";
import { to12h } from "@/lib/formatHour";

describe("to12h", () => {
  it("converte horas da tarde", () => {
    expect(to12h(17, "AM", "PM")).toBe("5 PM");
  });

  it("mantém horas da manhã", () => {
    expect(to12h(9, "AM", "PM")).toBe("9 AM");
  });

  it("meia-noite é 12 AM e meio-dia é 12 PM", () => {
    expect(to12h(0, "AM", "PM")).toBe("12 AM");
    expect(to12h(12, "AM", "PM")).toBe("12 PM");
  });

  it("usa o sufixo de cada idioma", () => {
    expect(to12h(17, "a.m.", "p.m.")).toBe("5 p.m.");
  });
});
