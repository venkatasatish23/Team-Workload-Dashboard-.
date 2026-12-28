
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskList from "./TaskList";
import type { Task } from "../types";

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
    title: "Learn TypeScript",
    completed: true
  }
];

describe("TaskList Component", () => {
  test("displays the employee name and tasks", () => {
    render(
      <TaskList
        tasks={sampleTasks}
        memberName="John"
        onToggleTask={() => {}}
        onDeleteTask={() => {}}
        readOnly={false}
      />
    );

    expect(screen.getByText("Tasks for John")).toBeInTheDocument();
    expect(screen.getByText("Learn React")).toBeInTheDocument();
    expect(screen.getByText("Learn TypeScript")).toBeInTheDocument();
  });

  test("calls onToggleTask when a checkbox is clicked", async () => {
    const user = userEvent.setup();
    const mockToggleTask = vi.fn();

    render(
      <TaskList
        tasks={sampleTasks}
        memberName="John"
        onToggleTask={mockToggleTask}
        onDeleteTask={() => {}}
        readOnly={false}
      />
    );

    const checkboxes = screen.getAllByRole("checkbox");

    await user.click(checkboxes[0]);

    expect(mockToggleTask).toHaveBeenCalledWith(1);
  });

  test("calls onDeleteTask when delete button is clicked", async () => {
    const user = userEvent.setup();
    const mockDeleteTask = vi.fn();

    render(
      <TaskList
        tasks={sampleTasks}
        memberName="John"
        onToggleTask={() => {}}
        onDeleteTask={mockDeleteTask}
        readOnly={false}
      />
    );

    const deleteButton = screen.getByRole("button", {
      name: "Delete Learn React"
    });

    await user.click(deleteButton);

    expect(mockDeleteTask).toHaveBeenCalledWith(1);
  });

  test("disables editing in Viewer Mode", () => {
    render(
      <TaskList
        tasks={sampleTasks}
        memberName="John"
        onToggleTask={() => {}}
        onDeleteTask={() => {}}
        readOnly={true}
      />
    );

    expect(screen.getByText("You can only view.")).toBeInTheDocument();

    const checkboxes = screen.getAllByRole("checkbox");

    checkboxes.forEach((checkbox) => {
      expect(checkbox).toBeDisabled();
    });

    expect(
      screen.getByRole("button", {
        name: "Delete Learn React"
      })
    ).toBeDisabled();
  });
});
