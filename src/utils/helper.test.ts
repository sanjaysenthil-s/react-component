import { describe, expect, it } from "vitest";
import { checkPasswordStrength } from "./helper";

describe("Check Password Strength", () => {
  it("should return Weak Password for empty password", () => {
    expect(checkPasswordStrength("")).toBe("Weak Password");
  });

  it("should return Level 1, when the count is 1", () => {
    expect(checkPasswordStrength("12345678")).toBe("Level 1");
  });

  it("should return Level 2, when the count is 2 or 3", () => {
    expect(checkPasswordStrength("micheck007")).toBe("Level 2");
  });

  it("should return Level 3, when the count is 4 or 5", () => {
    expect(checkPasswordStrength("micCheck&007")).toBe("Level 3");
  });
});
