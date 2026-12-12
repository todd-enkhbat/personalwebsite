import editions from "./bookEditions.json";
import type { ShelfBook } from "./content";

export type Jacket = {
  layout: "folio" | "panel" | "band" | "window";
  base: string;
  foil: string;
};

export type ReadingEntry = ShelfBook & {
  art: string;
  topic: string;
  description: string;
  source: string;
  jacket?: Jacket;
  edition?: string;
};

// Worldview → Bookshelf → Books → All, in “My order”, December 2026.
// A bibliographic snapshot only. Descriptions and illustrated jackets are for this site.
type Selection = Omit<ReadingEntry, "cover" | "jacket"> & (
  | { jacket: Jacket; cover?: never }
  | { cover: string; jacket?: never }
);

const selections: Selection[] = [
  {
    id: "discourses", title: "Discourses on Livy", author: "Niccolò Machiavelli",
    topic: "Politics", art: "rome", jacket: { layout: "folio", base: "#78251d", foil: "#ffdf9c" },
    description: "What if the quarrels between Rome’s nobles and plebeians helped keep the republic free? Machiavelli finds a case for public dissent in Livy’s history of Rome.",
    source: "https://press.uchicago.edu/ucp/books/book/chicago/D/bo3622353.html"
  },
  {
    id: "phenomenology", title: "The Phenomenology of Spirit", author: "Georg Wilhelm Friedrich Hegel",
    topic: "Philosophy", art: "spirit", jacket: { layout: "band", base: "#243946", foil: "#f3e8cf" },
    description: "How much can you know by pointing at something and saying “here” or “now”? Hegel starts with that small gesture and works his way toward a social account of knowledge.",
    source: "https://www.cambridge.org/core/books/georg-wilhelm-friedrich-hegel-the-phenomenology-of-spirit/6FEDB42FDEF2E5FF97FEAE0EEEDABE8E"
  },
  {
    id: "fountainhead", title: "The Fountainhead", author: "Ayn Rand",
    topic: "Fiction", art: "fountainhead", jacket: { layout: "panel", base: "#e4b767", foil: "#201c19" },
    description: "Howard Roark would sooner work in a quarry than build to someone else’s taste. Rand puts the cost of that conviction on the skyline of New York.",
    source: "https://www.penguinrandomhouse.com/books/296786/the-fountainhead-by-ayn-rand/"
  },
  {
    id: "prince", title: "The Prince", author: "Niccolò Machiavelli",
    topic: "Politics", art: "rome", cover: editions["prince"].cover,
    description: "Read alongside the Discourses, this is the view from the other end of power. A new ruler has won a state. What will it take to keep it?",
    source: editions["prince"].source
  },
  {
    id: "human-condition", title: "The Human Condition", author: "Hannah Arendt",
    topic: "Politics", art: "ethics", cover: "/paper-assets/books/human-condition-featured.jpg",
    description: "Baking bread, building a table and speaking in public each bring people together differently. Arendt calls these three kinds of activity labor, work and action.",
    source: "https://press.uchicago.edu/ucp/books/book/chicago/H/bo29137972.html"
  },
  {
    id: "alexander", title: "Alexander the Great", author: "Philip Freeman",
    topic: "Biography", art: "alexander", jacket: { layout: "band", base: "#193949", foil: "#ebcf99" },
    description: "Alexander crossed from Macedonia to India in barely a decade. Freeman follows the journey and the increasingly fragile alliances that made it possible.",
    source: "https://books.google.com/books/about/Alexander_the_Great.html?id=v550aeZcGowC"
  },
  {
    id: "wittgenstein", title: "Ludwig Wittgenstein", author: "Ray Monk",
    topic: "Biography", art: "wittgenstein", jacket: { layout: "panel", base: "#e3dcc8", foil: "#393126" },
    description: "A schoolteacher, a gardener and a professor of philosophy turn out to be the same man. Monk follows Wittgenstein between Cambridge and the places he went to get away from it.",
    source: "https://www.penguinrandomhouse.com/books/323610/ludwig-wittgenstein-by-ray-monk/"
  },
  {
    id: "strategy", title: "Strategy Is Attitude", author: "Ganzorig Ulziibayar",
    topic: "Strategy", art: "strategy", jacket: { layout: "window", base: "#192a29", foil: "#dfbf78" },
    description: "Two people can study the same facts and see different possibilities. Ulziibayar asks how much of strategic judgment takes shape before conscious analysis begins.",
    source: "https://www.strategyisattitude.com/"
  },
  {
    id: "after-physics", title: "After Physics", author: "David Z. Albert",
    topic: "Science", art: "physics", jacket: { layout: "band", base: "#152e51", foil: "#ffe39d" },
    description: "What would a complete description of the physical world leave for philosophy to do? Albert takes up that question through quantum mechanics, probability and the direction of time.",
    source: "https://www.jstor.org/stable/j.ctt13x0hvr"
  },
  {
    id: "time-and-chance", title: "Time and Chance", author: "David Z. Albert",
    topic: "Science", art: "history", cover: "/paper-assets/books/time-and-chance-featured.jpg",
    description: "A cup shatters on the floor. The pieces never reassemble. Albert asks how this familiar asymmetry can arise from physical laws that work in both directions.",
    source: "https://www.jstor.org/stable/j.ctvjsf57g"
  },
  {
    id: "probability", title: "The Probability Map of the Universe", author: "Barry Loewer, Brad Weslake & Eric Winsberg, editors",
    topic: "Science", art: "probability", jacket: { layout: "panel", base: "#352633", foil: "#f7d7a3" },
    description: "A conversation across essays about Time and Chance. The contributors test whether the universe’s initial state can explain why we remember the past and can influence the future.",
    source: "https://www.jstor.org/stable/j.ctv32nxzc6"
  },
  {
    id: "souls-of-black-folk", title: "The Souls of Black Folk", author: "W. E. B. Du Bois",
    topic: "History", art: "duBois", cover: editions["souls-of-black-folk"].cover,
    description: "Each chapter begins with a few bars of music. Du Bois sets the spirituals alongside essays on education, freedom and the experience of seeing yourself through someone else’s eyes.",
    source: editions["souls-of-black-folk"].source
  },
  {
    id: "shortness", title: "On the Shortness of Life", author: "Seneca",
    topic: "Philosophy", art: "seneca", jacket: { layout: "folio", base: "#303d3f", foil: "#ffdea1" },
    description: "Seneca imagines an audit of a lifetime. Subtract the hours spent on obligations, ambitions and other people’s demands. How much time was actually yours?",
    source: "https://www.penguin.co.uk/books/55097/on-the-shortness-of-life-by-seneca/9780141965093"
  },
  {
    id: "letters", title: "Letters from a Stoic", author: "Seneca",
    topic: "Philosophy", art: "letters", jacket: { layout: "window", base: "#723e28", foil: "#f3dbac" },
    description: "A noisy bathhouse, a journey, a conversation with a friend. In letters to Lucilius, Seneca turns the interruptions of an ordinary day into occasions to practice philosophy.",
    source: "https://www.penguinrandomhouse.com/books/317438/letters-from-a-stoic-by-seneca-translated-with-an-introduction-by-robin-campbell-cover-illustrated-by-coralie-bickford-smith/9780140442106/"
  },
  {
    id: "perfect-city", title: "The Perfect City-State", author: "Al-Farabi",
    topic: "Politics", art: "city", jacket: { layout: "band", base: "#155951", foil: "#f8da9f" },
    description: "A single person cannot secure everything a good life requires. Al-Farabi imagines a city whose inhabitants cooperate in pursuit of a shared idea of happiness.",
    source: "https://catalogue.bnf.fr/ark%3A/12148/cb34920997k"
  },
  {
    id: "enquiry", title: "An Enquiry Concerning the Principles of Morals", author: "David Hume",
    topic: "Philosophy", art: "morals", jacket: { layout: "panel", base: "#eedab6", foil: "#3b201c" },
    description: "Why do we admire generosity in someone who will never do us a favor? Hume looks for the origins of moral judgment in the sentiments we share.",
    source: "https://hackettpublishing.com/philosophy/moral-philosophy/an-enquiry-concerning-the-principles-of-morals"
  },
  {
    id: "reflections", title: "Reflections on the Revolution in France", author: "Edmund Burke",
    topic: "Politics", art: "france", jacket: { layout: "folio", base: "#303749", foil: "#ffe3af" },
    description: "In a letter to a young Frenchman, Burke asks how much of a society anyone can hope to redesign at once. His answer turns on obligations between generations.",
    source: "https://www.penguinrandomhouse.com/books/260920/reflections-on-the-revolution-in-france-by-edmund-burke/"
  },
  {
    id: "legislation", title: "An Introduction to the Principles of Morals and Legislation", author: "Jeremy Bentham",
    topic: "Politics", art: "law", jacket: { layout: "panel", base: "#572b23", foil: "#fff0ce" },
    description: "Suppose a law could be judged by adding up the pleasure and pain it causes. Bentham takes that premise seriously enough to ask what, exactly, we would count.",
    source: "https://oll.libertyfund.org/titles/bentham-an-introduction-to-the-principles-of-morals-and-legislation"
  },
  {
    id: "panopticon", title: "Panopticon, or The Inspection-House", author: "Jeremy Bentham",
    topic: "Politics", art: "panopticon", jacket: { layout: "window", base: "#252327", foil: "#ead8b1" },
    description: "Bentham’s design puts a single observer at the center of a circular building. The people around its edge can never tell when they are being watched.",
    source: "https://books.google.com/books/about/Panopticon_Or_The_Inspection_House.html?id=SYc5AAAAcAAJ"
  },
  {
    id: "philosophy-history", title: "Introduction to the Philosophy of History", author: "Georg Wilhelm Friedrich Hegel",
    topic: "History", art: "history", jacket: { layout: "band", base: "#373744", foil: "#fbdfb5" },
    description: "Can history have a direction when the people making it have such different aims? Hegel reads the record of states and revolutions as a changing understanding of freedom.",
    source: "https://hackettpublishing.com/history/introduction-to-the-philosophy-of-history"
  },
  {
    id: "darwin", title: "Darwin", author: "Charles Darwin",
    topic: "Science", art: "darwin", jacket: { layout: "folio", base: "#31472e", foil: "#f5dfaa" },
    description: "Small differences between individuals can reshape an entire species. The challenge is to see that process at work when a human lifetime captures so little of it.",
    source: "https://wwnorton.co.uk/books/9780393958492-darwin-a9829499-5a0a-4c4d-a8b7-f4b876efffa6"
  },
  {
    id: "lose-your-mother", title: "Lose Your Mother", author: "Saidiya Hartman",
    topic: "History", art: "mother", jacket: { layout: "panel", base: "#b15b37", foil: "#fff2d9" },
    description: "Hartman travels through Ghana along the Atlantic slave route. At the sites she visits, she confronts the distance between a place you can return to and a family history you cannot recover.",
    source: "https://books.google.com/books/about/Lose_Your_Mother.html?id=tSgFEAAAQBAJ"
  },
  {
    id: "ethics", title: "Ethics", author: "Benedictus de Spinoza",
    topic: "Philosophy", art: "spinoza", jacket: { layout: "window", base: "#183833", foil: "#f0d9a1" },
    description: "Spinoza writes about love, envy and freedom in the form of a geometry textbook. Each definition and proof brings the emotions further into the natural world.",
    source: "https://www.penguinrandomhouse.com/books/286292/ethics-by-benedict-de-spinoza/"
  },
  {
    id: "anti-oedipus", title: "Anti-Oedipus", author: "Gilles Deleuze & Félix Guattari",
    topic: "Philosophy", art: "anti", jacket: { layout: "band", base: "#bd3f24", foil: "#ffefcb" },
    description: "Where does desire come from? Deleuze and Guattari follow it out of the family and into the factories, institutions and markets of modern life.",
    source: "https://www.penguinrandomhouse.com/books/305132/anti-oedipus-by-gilles-deleuze-and-felix-guattari-preface-by-michel-foucault-introduction-by-mark-seem-translated-by-robert-hurley-mark-seem-and-helen-r-lane/"
  },
  {
    id: "classic-changes", title: "The Classic of Changes", author: "Richard John Lynn, translator",
    topic: "Philosophy", art: "changes", jacket: { layout: "window", base: "#54271d", foil: "#eed19b" },
    description: "Sixty-four figures, each made of six lines, offer a vocabulary for change. Lynn’s translation pairs the I Ching with Wang Bi’s commentary on how to read it.",
    source: "https://cup.columbia.edu/book/the-classic-of-changes/9780231514057/"
  },
  {
    id: "nomad", title: "Nomad Letters", author: "Nick Sleep & Qais Zakaria",
    topic: "Strategy", art: "nomad", jacket: { layout: "panel", base: "#d8c798", foil: "#24301f" },
    description: "In letters to their investment partners, Sleep and Zakaria return to an unusual question. What happens when a growing business gives its economies of scale back to its customers?",
    source: "https://stripe.press/book/nomad-letters"
  },
  {
    id: "central-philosophy", title: "The Central Philosophy of Tibet", author: "Robert A. F. Thurman",
    topic: "Philosophy", art: "himalaya", jacket: { layout: "folio", base: "#32315b", foil: "#f7d190" },
    description: "When should a teaching be read literally? Through his translation of Tsong Khapa, Thurman traces a Tibetan debate about language, interpretation and the nature of reality.",
    source: "https://press.princeton.edu/books/paperback/9780691020679/the-central-philosophy-of-tibet"
  }
];

export function artwork(name: string) {
  return `/paper-assets/books/art/${name}.webp`;
}

export const worldviewBooks: ReadingEntry[] = selections.map((book) => ({
  ...book,
  cover: book.cover ?? artwork(book.art)
}));
