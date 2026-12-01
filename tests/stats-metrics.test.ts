import { describe, expect, test } from "bun:test";
import { content } from "../src/lib/i18n";

describe("client results metrics", () => {
  test("uses the stated scale for each result per client in English and French", () => {
    for (const language of [content.en, content.fr]) {
      expect(language.stats.items.map(({ scale, perClient }) => ({ scale, perClient }))).toEqual([
        { scale: "millions", perClient: true },
        { scale: "thousands", perClient: true },
        { scale: "hundreds", perClient: true },
      ]);
    }
  });
});
