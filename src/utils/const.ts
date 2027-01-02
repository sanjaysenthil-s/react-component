import type { RecipeDataProps, TooltipProps } from "./props";

export const hasUpperCase = /[A-Z]/;
export const hasLowerCase = /[a-z]/;
export const hasNumber = /[0-9]/;
export const hasSpecialChar = /[^a-zA-Z0-9]/;
export const urlRegex =
  /^(?!.*\s)https?:\/\/(?:localhost(?::\d+)?|(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(?::\d+)?(?:\/[^\s]*)?$/;

export const AccordianInputs = [
  {
    title: "Javascript Basics",
    info: "Learn variables, functions, and loops in JavaScript.",
  },
  {
    title: "React.js Overview",
    info: "Understand components, state, and props in React.",
  },
  {
    title: "Node.js",
    info: "Basics of server-side development with Node.js.",
  },
  {
    title: "Full-Stack Development",
    info: "Build full-stack apps with React and Node.js.",
  },
];

export const recipesData: RecipeDataProps[] = [
  {
    id: 1,
    name: "Classic Margherita Pizza",
    cuisine: "Italian",
    image: "https://cdn.dummyjson.com/recipe-images/1.webp",
    rating: 4.6,
    reviewCount: 98,
  },
  {
    id: 2,
    name: "Vegetarian Stir-Fry",
    cuisine: "Asian",
    image: "https://cdn.dummyjson.com/recipe-images/2.webp",
    rating: 4.7,
    reviewCount: 26,
  },
  {
    id: 3,
    name: "Chocolate Chip Cookies",
    cuisine: "American",
    image: "https://cdn.dummyjson.com/recipe-images/3.webp",
    rating: 4.9,
    reviewCount: 13,
  },
  {
    id: 4,
    name: "Chicken Alfredo Pasta",
    cuisine: "Italian",
    image: "https://cdn.dummyjson.com/recipe-images/4.webp",
    rating: 4.9,
    reviewCount: 82,
  },
  {
    id: 5,
    name: "Mango Salsa Chicken",
    cuisine: "Mexican",
    image: "https://cdn.dummyjson.com/recipe-images/5.webp",
    rating: 4.9,
    reviewCount: 63,
  },
  {
    id: 6,
    name: "Quinoa Salad with Avocado",
    cuisine: "Mediterranean",
    image: "https://cdn.dummyjson.com/recipe-images/6.webp",
    rating: 4.4,
    reviewCount: 59,
  },
  {
    id: 7,
    name: "Tomato Basil Bruschetta",
    cuisine: "Italian",
    image: "https://cdn.dummyjson.com/recipe-images/7.webp",
    rating: 4.7,
    reviewCount: 95,
  },
  {
    id: 8,
    name: "Beef and Broccoli Stir-Fry",
    cuisine: "Asian",
    image: "https://cdn.dummyjson.com/recipe-images/8.webp",
    rating: 4.7,
    reviewCount: 58,
  },
  {
    id: 9,
    name: "Caprese Salad",
    cuisine: "Italian",
    image: "https://cdn.dummyjson.com/recipe-images/9.webp",
    rating: 4.6,
    reviewCount: 82,
  },
  {
    id: 10,
    name: "Shrimp Scampi Pasta",
    cuisine: "Italian",
    image: "https://cdn.dummyjson.com/recipe-images/10.webp",
    rating: 4.3,
    reviewCount: 5,
  },
];
export const Recipieratings: string[] = ["4.0+", "4.3+", "4.5+", "4.7+", "4.9"];

export const tooltipIcons: TooltipProps[] = [
  { emoji: "🏠", label: "Home" },
  { emoji: "📧", label: "Email" },
  { emoji: "⚙️", label: "Settings" },
];

export const guessTheNumberFeedback = {
  correct: (x: number) =>
    `Congratulations! You guessed the number in ${x} attempts.`,
  lesser: "Too low! Try again.",
  greater: "Too high! Try again.",
  invalid: "Please enter a number between 1 and 100.",
};
export const readMoreText = `React is a popular JavaScript library developed by Facebook for 
  building user interfaces, especially single-page applications. It allows
   developers to create reusable UI components that efficiently update and 
   render as data changes. One of React’s key features is the virtual DOM, 
   which improves performance by minimizing direct manipulation of the actual
    DOM.`;
export const PinItems = [
  { id: 1, text: "Buy groceries", pinned: false },
  { id: 2, text: "Call Alice", pinned: false },
  { id: 3, text: "Meeting with Bob", pinned: false },
  { id: 4, text: "Pay electricity bill", pinned: false },
  { id: 5, text: "Read a book", pinned: false },
  { id: 6, text: "Go for a walk", pinned: false },
  { id: 7, text: "Fix bug #234", pinned: false },
  { id: 8, text: "Review pull requests", pinned: false },
];
export const notifications = [
  {
    id: 1,
    title: "New Message",
    message: "You have a new message from John",
    timestamp: "2 minutes ago",
    isRead: false,
  },
  {
    id: 2,
    title: "Order Update",
    message: "Your order #12345 has been shipped",
    timestamp: "1 hour ago",
    isRead: false,
  },
  {
    id: 3,
    title: "Reminder",
    message: "Don't forget about your meeting at 3 PM",
    timestamp: "3 hours ago",
    isRead: true,
  },
  {
    id: 4,
    title: "System Alert",
    message: "Scheduled maintenance tonight at 2 AM",
    timestamp: "5 hours ago",
    isRead: false,
  },
  {
    id: 5,
    title: "Welcome",
    message: "Welcome to our platform! Get started with these tips",
    timestamp: "1 day ago",
    isRead: true,
  },
  {
    id: 6,
    title: "Payment Received",
    message: "Payment of $99.99 has been received",
    timestamp: "2 days ago",
    isRead: true,
  },
];

export const defaultFruits = [
  "Banana",
  "Apple",
  "Cherry",
  "Mango",
  "Blueberry",
  "Kiwi",
  "Pineapple",
  "Fig",
];
