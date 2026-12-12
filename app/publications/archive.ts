import { publicationContexts, publications, type PublicationPiece } from "../data/content";

const month = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });
const yearOf = (piece: PublicationPiece) => piece.date.slice(0, 4);
export const years = [...new Set(publications.map(yearOf))].sort().reverse();
export const contexts = { all: "All", ...publicationContexts };

export function dateline(piece: PublicationPiece) {
  return `${piece.season ?? month.format(new Date(piece.date))} ${yearOf(piece)}`;
}

// Place undated summer appearances together between May and August.
// Keep the precise dates out of the display and the URL.
const sortKey = (piece: PublicationPiece) => piece.season ? yearOf(piece) + "-07" : piece.date;

export type Archive = {
  context: keyof typeof contexts;
  year: string;
  oldest: boolean;
  list: boolean;
};

export const initialArchive: Archive = { context: "all", year: "", oldest: false, list: false };

export function entries({ context, year, oldest }: Archive) {
  return publications
    .filter(piece => (context === "all" || piece.context === context) && (!year || yearOf(piece) === year))
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)) * (oldest ? 1 : -1));
}

export function readArchive(params: URLSearchParams): Archive {
  const context = params.get("context");
  return {
    context: context && Object.hasOwn(contexts, context) ? context as Archive["context"] : "all",
    year: years.find(y => y === params.get("year")) ?? "",
    oldest: params.get("sort") === "oldest",
    list: params.get("view") === "list"
  };
}

export function archiveUrl(archive: Archive, id = "") {
  const url = new URL(location.href);
  const values = {
    context: archive.context === "all" ? "" : archive.context,
    year: archive.year,
    sort: archive.oldest ? "oldest" : "",
    view: archive.list ? "list" : ""
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  url.hash = id;
  return url;
}
