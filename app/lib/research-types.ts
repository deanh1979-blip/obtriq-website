export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type VisualKind =
  | "filing"
  | "news"
  | "comparison"
  | "dilution"
  | "catalyst"
  | "conviction"
  | "market"
  | "checklist"
  | "warning";

export type Guide = {
  title: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  heroVisual: VisualKind;
  content: ContentBlock[];
  category?: string;
  sources?: {title: string; url: string}[];
  related?: string[];
};

