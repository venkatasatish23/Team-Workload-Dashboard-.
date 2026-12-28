
import { describe, test, expect, vi } from "vitest";

import {
  render,
  screen,
  within
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import TeamTable from "./TeamTable";

import type { TeamMember, Task } from "../types";

const sampleMembers: TeamMember[] = [
  {
    id: 1,
    name: "John",
    username: "john",
    email: "john@example.com",
    company: { name: "ABC Company" }
  },
  {
    id: 2,
    name: "David",
    username: "david",
    email: "david@example.com",
    company: { name: "XYZ Company" }
  }
];

const sampleTasks: Task[] = [
  {
    id: 1,
    userId: 1,
    title: "Learn React",
    completed: false
  },
  {
    id: 2,
    userId: 1,
    title: "Learn Redux",
    completed: true
  }
];

describe("TeamTable Component", () => {

  test("displays employee names and company details", () => {
    render(
      <TeamTable
        members={sampleMembers}
        tasks={sampleTasks}
        onSelectMember={() => {}}
      />
    );

    expect(screen.getByText("John")).toBeInTheDocument();
    expect(screen.getByText("David")).toBeInTheDocument();
    expect(screen.getByText("ABC Company")).toBeInTheDocument();
    expect(screen.getByText("XYZ Company")).toBeInTheDocument();
  });

 
test("calculates employee task counts and workload", () => {
  render(
    <TeamTable
      members={sampleMembers}
      tasks={sampleTasks}
      onSelectMember={() => {}}
    />
  );

  const johnRow = screen.getByRole("row", {
    name: /John ABC Company/
  });

  const cells = within(johnRow).getAllByRole("gridcell");

  // Open Tasks
  expect(cells[2]).toHaveTextContent("1");

  // Done Tasks
  expect(cells[3]).toHaveTextContent("1");

  // Completion percentage
  expect(cells[4]).toHaveTextContent("50%");

  // Workload
  expect(cells[5]).toHaveTextContent("Light");
});


  test("calls onSelectMember when an employee row is clicked", async () => {
    const user = userEvent.setup();
    const mockSelectMember = vi.fn();

    render(
      <TeamTable
        members={sampleMembers}
        tasks={sampleTasks}
        onSelectMember={mockSelectMember}
      />
    );

    const johnRow = screen.getByRole("row", {
      name: /John ABC Company/
    });

    await user.click(johnRow);

    expect(mockSelectMember).toHaveBeenCalledWith(1);
  });

});
