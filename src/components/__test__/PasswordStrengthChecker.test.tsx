import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import PasswordStrengthChecker from "../PasswordStrengthChecker";

describe("PasswordStrengthChecker", () => {
  it("should render the heading, input and button", () => {
    render(<PasswordStrengthChecker />);
    expect(
      screen.getByRole("heading", { name: "Password Strength Checker" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Check Strength" }),
    ).toBeInTheDocument();
  });

  it("should not display strength indicator initially", () => {
    render(<PasswordStrengthChecker />);
    expect(screen.queryByText(/Strength:/)).not.toBeInTheDocument();
  });

  it("should contain the entered password", async () => {
    const user = userEvent.setup();
    render(<PasswordStrengthChecker />);
    const passwordInput: HTMLInputElement = screen.getByPlaceholderText(
      "Enter your Password",
    );
    await user.type(passwordInput, "micCheck&007");
    expect(passwordInput).toHaveValue("micCheck&007");
  });

  it("should display the password strength when user clicks 'Check Strength' ", async () => {
    const user = userEvent.setup();
    render(<PasswordStrengthChecker />);
    const passwordInput: HTMLInputElement = screen.getByPlaceholderText(
      "Enter your Password",
    );
    const checkStrengthButton = screen.getByRole("button", {
      name: "Check Strength",
    });

    await user.type(passwordInput, "micCheck&007");
    await user.click(checkStrengthButton);

    expect(screen.getByText(/Strength:/)).toBeInTheDocument();
    expect(screen.getByText("Level 3")).toBeInTheDocument();
  });

  it("should display Weak Password for clicking empty input", async () => {
    const user = userEvent.setup();
    render(<PasswordStrengthChecker />);
    const checkStrengthButton = screen.getByRole("button", {
      name: "Check Strength",
    });
    await user.click(checkStrengthButton);
    expect(screen.getByText(/Strength:/)).toBeInTheDocument();
    expect(screen.getByText("Weak Password")).toBeInTheDocument();
  });

  it("should display appropriate strength message for different password inputs", async () => {
    const user = userEvent.setup();
    render(<PasswordStrengthChecker />);
    const passwordInput = screen.getByPlaceholderText("Enter your Password");
    const checkStrengthButton = screen.getByRole("button", {
      name: "Check Strength",
    });

    const testCases = [
      { password: "", expected: "Weak Password" },
      { password: "12345678", expected: "Level 1" },
      { password: "micheck007", expected: "Level 2" },
      { password: "micCheck&007", expected: "Level 3" },
    ];

    for (const { password, expected } of testCases) {
      await user.clear(passwordInput);
      if (password) {
        await user.type(passwordInput, password);
      }
      await user.click(checkStrengthButton);
      expect(screen.getByText(/Strength:/)).toBeInTheDocument();
      expect(screen.getByText(expected)).toBeInTheDocument();
    }
  });

  it("should display the password strength when user activates the button using the keyboard", async () => {
    const user = userEvent.setup();
    render(<PasswordStrengthChecker />);
    const passwordInput: HTMLInputElement = screen.getByPlaceholderText(
      "Enter your Password",
    );
    const checkStrengthButton = screen.getByRole("button", {
      name: "Check Strength",
    });

    await user.type(passwordInput, "micCheck&007");
    await user.tab();

    expect(checkStrengthButton).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByText(/Strength:/)).toBeInTheDocument();
    expect(screen.getByText("Level 3")).toBeInTheDocument();
  });
});
