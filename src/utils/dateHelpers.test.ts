
import { describe, test, expect } from "vitest";
import { formatDisplayDate } from "./dateHelpers";

describe("formatDisplayDate", () => {
  test("formats a valid date correctly", () => {
    expect(formatDisplayDate("2026-11-05")).toBe("05 Nov 2026");
  });

  test("returns empty string for an invalid date", () => {
    expect(formatDisplayDate("invalid-date")).toBe("");
  });
});
