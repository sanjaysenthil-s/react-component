import {
  Accordian,
  Autosave,
  BackToTop,
  BlogPosts,
  ChipsInput,
  ContactForm,
  CopyClipboard,
  DarkModeToggle,
  GuessTheNumber,
  LeapYear,
  MortgageCalculator,
  PasswordStrengthChecker,
  ProgressBar,
  RecepieFilter,
  Tooltip,
  URLValidator,
  ZigzagString,
} from "../components";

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
    name: "Copy to Clipboard",
    path: "copy-to-clipboard",
    element: <CopyClipboard />,
  },
  {
    name: "Contact-Form",
    path: "contact-form",
    element: <ContactForm />,
  },
  {
    name: "Zigzag String",
    path: "zigzag-string",
    element: <ZigzagString />,
  },
  {
    name: "Auto Save Input",
    path: "auto-save-input",
    element: <Autosave />,
  },
  {
    name: "Tooltip",
    path: "tooltip",
    element: <Tooltip />,
  },
  {
    name: "Guess the Number",
    path: "guess-the-number",
    element: <GuessTheNumber />,
  },
  {
    name: "Leap Year Checker",
    path: "leap-year-checker",
    element: <LeapYear />,
  },
  {
    name: "Blog Posts",
    path: "blog-posts",
    element: <BlogPosts />,
  },
];
