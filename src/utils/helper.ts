import {
  hasLowerCase,
  hasNumber,
  hasSpecialChar,
  hasUpperCase,
  urlRegex,
} from "./const";

export const checkPasswordStrength = (password: string): string => {
  if (password.length === 0) {
    return "Weak Password";
  }

  const checks: boolean[] = [
    password.length < 8,
    hasUpperCase.test(password),
    hasLowerCase.test(password),
    hasNumber.test(password),
    hasSpecialChar.test(password),
  ];
  const count = checks.filter(Boolean).length;
  if (count === 1) {
    return "Level 1";
  } else if (count === 2 || count === 3) {
    return "Level 2";
  } else if (count === 4 || count === 5) {
    return "Level 3";
  } else {
    return "Weak Password";
  }
};

export const urlValidation = (url: string): boolean => {
  const urlPattern = urlRegex;
  return urlPattern.test(url);
};
