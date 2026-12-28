import copy from "@/data/page-copy.json";

export interface PageCopyLink {
  label: string;
  href: string;
}

export interface PageCopySection {
  heading: string;
  paragraphs: string[];
  /** List items; `**bold**` marks the lead words. */
  items?: string[];
  links?: PageCopyLink[];
}

/** Approved wording for one main page. The page and its FAQ markup both read from here. */
export interface PageCopy {
  title: string;
  description: string;
  h1: string;
  answer: string;
  button: string;
  sections: PageCopySection[];
  faqs: { q: string; a: string }[];
  links: PageCopyLink[];
}

export function getPageCopy(path: keyof typeof copy): PageCopy {
  return copy[path] as PageCopy;
}
