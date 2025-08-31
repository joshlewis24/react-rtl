import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

test("renders heading", () => {
  render(<Counter />);
  expect(screen.getByText("Counter App")).toBeInTheDocument();
});

test("initial count is 0", () => {
  render(<Counter />);
  expect(screen.getByTestId("count").textContent).toBe("0");
});

test("increment button works", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Increment"));
  expect(screen.getByTestId("count").textContent).toBe("1");
});

test("decrement button works", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Decrement"));
  expect(screen.getByTestId("count").textContent).toBe("-1");
});
