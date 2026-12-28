import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

describe("Navbar Component", () => {
  test("displays the dashboard title", () => {
    render(<Navbar />);

    expect(
      screen.getByText("Team Workload Dashboard")
    ).toBeInTheDocument();
  });
});
