import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

describe("App Component", () => {
  test("renders welcome message", () => {
    render(<App />);
    const welcomeElement = screen.getByText(/Welcome!, Suraj Kushwaha/i);
    expect(welcomeElement).toBeInTheDocument();
  });
  test("render button", () => {
    render(<App />);
    const buttonElement = screen.getByText(/Click Me/i);
    expect(buttonElement).toBeInTheDocument();
  });
});
