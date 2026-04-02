import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders dashboard title", () => {
  render(<App />);
  const linkElement = screen.getByText(/Smart City Dashboard/i);
  expect(linkElement).toBeDefined();
});

test("filters devices by name", async () => {
  render(<App />);
  const searchInput = screen.getByPlaceholderText(/Search devices.../i);

  fireEvent.change(searchInput, { target: { value: "Main Gate" } });

  const device = screen.getByText(/Main Gate/i);
  expect(device).toBeDefined();
});
