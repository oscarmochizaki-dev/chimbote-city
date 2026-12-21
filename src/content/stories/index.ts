import { locales, type Locale } from "@/i18n/locales";
import { laBahia } from "./la-bahia";
import { sample } from "./sample";
import type { Story } from "./types";

export const stories: Story[] = [laBahia, sample];

export function getStoryBySlug(locale: Locale, slug: string): Story | undefined {
  return stories.find((s) => s.text[locale].slug === slug);
}

export function getStoryById(id: string): Story | undefined {
  return stories.find((s) => s.id === id);
}

// Used by the language switch: same story, other language.
export function getStoryPath(id: string, locale: Locale): string | undefined {
  const story = getStoryById(id);
  return story ? `/${locale}/stories/${story.text[locale].slug}` : undefined;
}

// Every { locale, slug } pair, for generateStaticParams.
export function getAllStoryParams() {
  return stories.flatMap((s) =>
    locales.map((locale) => ({ locale, slug: s.text[locale].slug })),
  );
}
