import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "./LoginForm";

test("renders form inputs", () => {
  render(<LoginForm />);
  expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
});

test("typing works in inputs", () => {
  render(<LoginForm />);
  const emailInput = screen.getByPlaceholderText("Email");
  const passwordInput = screen.getByPlaceholderText("Password");

  fireEvent.change(emailInput, { target: { value: "test@example.com" } });
  fireEvent.change(passwordInput, { target: { value: "secret" } });

  expect(emailInput.value).toBe("test@example.com");
  expect(passwordInput.value).toBe("secret");
});

test("submitting shows welcome message", () => {
  render(<LoginForm />);
  const emailInput = screen.getByPlaceholderText("Email");
  fireEvent.change(emailInput, { target: { value: "test@example.com" } });

  fireEvent.click(screen.getByText("Login"));
  expect(screen.getByText("Welcome, test@example.com")).toBeInTheDocument();
});
