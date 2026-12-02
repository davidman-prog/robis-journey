import { describe, it, expect } from "vitest";
import { run } from "./interpreter";

describe("interpreter", () => {
  it("right 1 moves Robi one cell", () => {
    const tokens = [
      { type: "direction", value: "ימינה", line: 1 },
      { type: "number", value: 1, line: 1 },
    ];

    expect(run(tokens)).toEqual([{ row: 0, col: 1 }]);
  });
});