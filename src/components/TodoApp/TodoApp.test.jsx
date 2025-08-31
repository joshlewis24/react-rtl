import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "./TodoApp";

test("renders input and add button", () => {
  render(<TodoApp />);
  expect(screen.getByPlaceholderText("Enter todo")).toBeInTheDocument();
  expect(screen.getByText("Add")).toBeInTheDocument();
});

test("adding a todo updates list", () => {
  render(<TodoApp />);
  fireEvent.change(screen.getByPlaceholderText("Enter todo"), {
    target: { value: "Learn RTL" },
  });
  fireEvent.click(screen.getByText("Add"));
  expect(screen.getByText("Learn RTL")).toBeInTheDocument();
});

test("deleting a todo removes it", () => {
  render(<TodoApp />);
  fireEvent.change(screen.getByPlaceholderText("Enter todo"), {
    target: { value: "Learn RTL" },
  });
  fireEvent.click(screen.getByText("Add"));
  fireEvent.click(screen.getByText("Delete"));
  expect(screen.queryByText("Learn RTL")).not.toBeInTheDocument();
});
