import { describe, expect, it } from "vitest";
import { filterByCategory } from "../../src/lib/projects";

const sample = [
  { id: "a", categories: ["econometria", "geoespacial"] },
  { id: "b", categories: ["riesgo", "ia"] },
  { id: "c", categories: ["geoespacial", "datos"] },
];

describe("project category filter helper", () => {
  it("returns all items for all/null/undefined", () => {
    expect(filterByCategory(sample, "all")).toHaveLength(3);
    expect(filterByCategory(sample, null)).toHaveLength(3);
    expect(filterByCategory(sample, undefined)).toHaveLength(3);
  });

  it("filters matching categories cleanly", () => {
    expect(filterByCategory(sample, "geoespacial").map((x) => x.id)).toEqual(["a", "c"]);
    expect(filterByCategory(sample, "ia").map((x) => x.id)).toEqual(["b"]);
  });

  it("returns empty array for unmatched categories", () => {
    expect(filterByCategory(sample, "unknown")).toEqual([]);
  });
});
