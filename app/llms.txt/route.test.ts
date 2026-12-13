import { describe, expect, test } from "vitest";
import { APP_STORE_URLS, BOOK_LINKS, COPARENTS_APP_STORE } from "@/lib/links";
import { GET } from "./route";

describe("GET /llms.txt", () => {
  test("liefert Klartext mit H1 und Zusammenfassung", async () => {
    const res = GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    const body = await res.text();
    expect(body.startsWith("# Werle Technologies\n")).toBe(true);
    expect(body).toMatch(/^> /m);
  });

  test("enthält jeden Kauf-Link für Buch und Apps", async () => {
    const body = await GET().text();
    for (const url of [
      ...Object.values(BOOK_LINKS).filter(Boolean),
      ...Object.values(APP_STORE_URLS),
      COPARENTS_APP_STORE,
    ]) {
      expect(body).toContain(url);
    }
  });

  test("hat keine leeren Links", async () => {
    const body = await GET().text();
    expect(body).not.toMatch(/\]\(\s*\)/);
    expect(body).not.toContain("undefined");
  });
});
