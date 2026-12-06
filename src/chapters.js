import * as chapter1 from "./data.js";
import * as chapter2 from "./chapter2.js";

export const chapters = [
  {
    ...chapter1,
    number: 1,
    label: "01",
    title: "Introduction to Electronic Communication",
    heading: ["Introduction to", "Electronic Communication."],
    eyebrow: "THE FUNDAMENTALS",
    pages: "28–29",
    storageKey: "signal-notes-ch1-v1",
  },
  {
    ...chapter2,
    number: 2,
    label: "02",
    title: "Electronic Fundamentals for Communications",
    heading: ["Electronic Fundamentals", "for Communications."],
    eyebrow: "CIRCUITS & SIGNALS",
    pages: "90–91",
    storageKey: "signal-notes-ch2-v1",
  },
];
