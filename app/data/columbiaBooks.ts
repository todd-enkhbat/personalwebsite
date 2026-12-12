import { bookDescriptions } from "./bookDescriptions";
import editions from "./bookEditions.json";
import type { ShelfBook } from "./content";
import type { ReadingEntry } from "./worldviewBooks";

export const readingThemes = [
  { id: "ethics", art: "ethics", title: "Ethics & the examined life", books: ["republic", "nicomachean-ethics", "letter-to-menoeceus", "handbook", "meditations", "groundwork"] },
  { id: "faith", art: "changes", title: "Faith, reason & knowledge", books: ["i-ching", "city-of-god", "quran", "hayy-ibn-yaqzan", "rescuer-from-error", "muqaddimah", "discourse-on-method"] },
  { id: "state", art: "rome", title: "The state & the social order", books: ["mahabharata", "art-of-war", "politics", "prince", "leviathan", "second-treatise", "social-contract", "wealth-of-nations", "democracy-in-america"] },
  { id: "liberty", art: "history", title: "Liberty, equality & emancipation", books: ["city-of-ladies", "vindication", "what-is-enlightenment", "on-liberty", "narrative-douglass", "souls-of-black-folk", "annihilation-of-caste", "letter-birmingham"] },
  { id: "modernity", art: "seneca", title: "Power & the critique of modernity", books: ["discourse-on-inequality", "marx-engels-reader", "genealogy-of-morals", "civilization-and-its-discontents", "hind-swaraj", "second-sex", "wretched-of-the-earth", "discipline-and-punish"] }
];

export function columbiaEntry(book: ShelfBook): ReadingEntry {
  const theme = readingThemes.find((entry) => entry.books.includes(book.id));
  const edition = editions[book.id as keyof typeof editions];
  const credit = book.author.split(" · translated by ")[1];
  const note = credit && edition?.editionNote.includes(credit) ? "" : edition?.editionNote;
  return {
    ...book,
    topic: theme?.title ?? "Contemporary Civilization",
    art: theme?.art ?? "ethics",
    description: bookDescriptions[book.id],
    edition: edition ? [edition.publisher, edition.binding, note].filter(Boolean).join(" · ") : undefined,
    source: edition?.source ?? `https://www.goodreads.com/search?q=${encodeURIComponent(book.title + " " + book.author)}`
  };
}
