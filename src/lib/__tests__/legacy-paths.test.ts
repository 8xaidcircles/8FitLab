import { describe, expect, it } from "vitest";
import { isLegacyTemplatePath } from "@/lib/legacy-paths";

describe("isLegacyTemplatePath", () => {
  it.each([
    "/2025/01/08/how-evs-are-shaping-the-future-of-urban-commutes",
    "/2025/01/08/how-evs-are-shaping-the-future-of-urban-commutes/",
    "/2025/01/08",
    "/2025/01/08/",
    "/category/uncategorized",
    "/category/uncategorized/",
    "/category",
  ])("%s は旧テンプレート", (path) => {
    expect(isLegacyTemplatePath(path)).toBe(true);
  });

  it.each([
    "/",
    "/blog",
    "/blog/data-analyst-school",
    "/blog/category/school",
    "/goal-fit",
    "/2025",
    "/category-archive",
  ])("%s は現行ルート", (path) => {
    expect(isLegacyTemplatePath(path)).toBe(false);
  });
});
