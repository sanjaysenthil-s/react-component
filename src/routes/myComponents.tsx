import Accordian from "../components/Accordian";
import ChipsInput from "../components/ChipsInput";
import MortgageCalculator from "../components/MortgageCalculator";
import PasswordStrengthChecker from "../components/PasswordStrengthChecker";
import ProgressBar from "../components/ProgressBar";
import DarkModeToggle from "../components/DarkModeToggl";
import URLValidator from "../components/URLValidator";
import RecepieFilter from "../components/RecipeFilter";
import BackToTop from "../components/BackToTop";
import CopyClipboard from "../components/CopyClipboard";
import ContactForm from "../components/ContactForm";
import ZigzagString from "../components/ZigzagString";

export const myComponents = [
  {
    name: "Chips Input",
    path: "chips-input",
    element: <ChipsInput />,
  },
  {
    name: " Password Strength Checker",
    path: "password-strength-checker",
    element: <PasswordStrengthChecker />,
  },
  {
    name: "URL Validator",
    path: "url-validator",
    element: <URLValidator />,
  },
  {
    name: "Progress Bar",
    path: "progress-bar",
    element: <ProgressBar />,
  },
  {
    name: "Mortgage Calculator",
    path: "mortgage-calculator",
    element: <MortgageCalculator />,
  },
  {
    name: "Accordian",
    path: "accordian",
    element: <Accordian />,
  },
  {
    name: "Dark Mode Toggle",
    path: "dark-mode-toggle",
    element: <DarkModeToggle />,
  },
  {
    name: "Recepie Filter",
    path: "recepie-filter",
    element: <RecepieFilter />,
  },
  {
    name: "Back To Top",
    path: "back-to-top",
    element: <BackToTop />,
  },
  {
    name: "CopyClipboard",
    path: "copy-to-clipboard",
    element: <CopyClipboard />,
  },
  {
    name: "ContactForm",
    path: "contact-form",
    element: <ContactForm />,
  },
  {
    name: "ZigzagString",
    path: "zigzag-string",
    element: <ZigzagString />,
  },
];
