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

  it("down 2 moves Robi two cells down", () => {
    const tokens = [
      { type: "direction", value: "למטה", line: 1 },
      { type: "number", value: 2, line: 1 },
    ];

    expect(run(tokens)).toEqual([
      { row: 1, col: 0 },
      { row: 2, col: 0 },
    ]);
  });

  it("right 2 then left 1", () => {
    const tokens = [
      { type: "direction", value: "ימינה", line: 1 },
      { type: "number", value: 2, line: 1 },
      { type: "direction", value: "שמאלה", line: 2 },
      { type: "number", value: 1, line: 2 },
    ];

    expect(run(tokens)).toEqual([
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 0, col: 1 },
    ]);
  });

  it("down 1 then up 1", () => {
    const tokens = [
      { type: "direction", value: "למטה", line: 1 },
      { type: "number", value: 1, line: 1 },
      { type: "direction", value: "למעלה", line: 2 },
      { type: "number", value: 1, line: 2 },
    ];


    expect(run(tokens)).toEqual([
      { row: 1, col: 0 },
      { row: 0, col: 0 },
    ]);
  });
});
