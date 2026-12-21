import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/locales";

// Text that changes per language.
export type StoryText = {
  slug: string; // localized URL slug, e.g. "la-bahia" / "the-bay"
  title: string;
  intro: string; // Home reads title + intro for the featured card
  body: string[]; // the contributor's account, one item per paragraph
  alt: string; // descriptive alt text for the photo
  approxDate?: string; // e.g. "Alrededor de 1965"; omit if unknown
};

// One record shared by both languages.
export type Story = {
  id: string; // stable ID; the language switch resolves by this
  image: StaticImageData;
  photoCredit: string; // same credit in both versions
  contributor: string;
  place: string;
  isDevSample: boolean; // true = test fixture, never publish
  text: Record<Locale, StoryText>;
};
