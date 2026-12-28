import { describe, test, expect } from "vitest";

import {
  getWorkload,
  getCompletionPercentage
} from "./teamHelpers";

// Test workload calculation
describe("getWorkload", () => {
  test("returns Light for fewer than 6 open tasks", () => {
    expect(getWorkload(0)).toBe("Light");
    expect(getWorkload(5)).toBe("Light");
  });

  test("returns Busy for 6 to 12 open tasks", () => {
    expect(getWorkload(6)).toBe("Busy");
    expect(getWorkload(12)).toBe("Busy");
  });

  test("returns Overloaded for more than 12 open tasks", () => {
    expect(getWorkload(13)).toBe("Overloaded");
    expect(getWorkload(16)).toBe("Overloaded");
  });
});

// Test completion percentage calculation
describe("getCompletionPercentage", () => {
  test("returns 0 when there are no tasks", () => {
    expect(getCompletionPercentage(0, 0)).toBe(0);
  });

  test("calculates completion percentage correctly", () => {
    expect(getCompletionPercentage(10, 5)).toBe(50);
    expect(getCompletionPercentage(10, 8)).toBe(80);
  });

  test("returns 100 when all tasks are completed", () => {
    expect(getCompletionPercentage(10, 10)).toBe(100);
  });
});