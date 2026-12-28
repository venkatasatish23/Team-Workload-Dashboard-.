
import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddTask from "./AddTask";

describe("AddTask Component", () => {
  test("does not add an empty task", async () => {
    const user = userEvent.setup();
    const mockAddTask = vi.fn();

    const alertMock = vi
      .spyOn(window, "alert")
      .mockImplementation(() => {});

    render(
      <AddTask onAddTask={mockAddTask} readOnly={false} />
    );

    await user.click(
      screen.getByRole("button", { name: /add task/i })
    );

    expect(mockAddTask).not.toHaveBeenCalled();
    expect(alertMock).toHaveBeenCalledWith("Please enter a task!");

    alertMock.mockRestore();
  });

  test("displays the task input and Add Task button", () => {
    render(
      <AddTask onAddTask={() => {}} readOnly={false} />
    );

    expect(
      screen.getByLabelText("Enter a new task")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /add task/i })
    ).toBeInTheDocument();
  });

  test("adds a task when the form is submitted", async () => {
    const user = userEvent.setup();
    const mockAddTask = vi.fn();

    render(
      <AddTask onAddTask={mockAddTask} readOnly={false} />
    );

    const input = screen.getByLabelText("Enter a new task");

    await user.type(input, "Learn Redux");

    await user.click(
      screen.getByRole("button", { name: /add task/i })
    );

    expect(mockAddTask).toHaveBeenCalledWith("Learn Redux");
  });

  test("rejects task titles longer than 100 characters", async () => {
    const user = userEvent.setup();
    const mockAddTask = vi.fn();

    const alertMock = vi
      .spyOn(window, "alert")
      .mockImplementation(() => {});

    render(
      <AddTask onAddTask={mockAddTask} readOnly={false} />
    );

    const input = screen.getByLabelText("Enter a new task");
    const longTitle = "A".repeat(101);

    await user.type(input, longTitle);

    await user.click(
      screen.getByRole("button", { name: /add task/i })
    );

    expect(mockAddTask).not.toHaveBeenCalled();
    expect(alertMock).toHaveBeenCalledWith(
      "Task title cannot exceed 100 characters!"
    );

    alertMock.mockRestore();
  });

  test("disables adding tasks in Viewer Mode", () => {
    render(
      <AddTask onAddTask={() => {}} readOnly={true} />
    );

    const input = screen.getByRole("textbox");

    const addButton = screen.getByRole("button", {
      name: /add task/i
    });

    expect(input).toBeDisabled();
    expect(addButton).toBeDisabled();
  });
});
