
import type { Metadata } from "next";
import { Suspense } from "react";   // Display placeholder content before the actual content is ready.
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllStoryParams, getStoryBySlug, getStoryPath } from "@/content/stories";
import { isLocale, labels, type Locale } from "@/i18n/locales";
import styles from "./story.module.css";

export function generateStaticParams() {
  return getAllStoryParams();
}

async function load(params: PageProps<"/[locale]/stories/[slug]">["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const story = getStoryBySlug(locale, slug);
  if (!story) notFound();
  return { locale, story };
}

export async function generateMetadata(
  { params }: PageProps<"/[locale]/stories/[slug]">,
): Promise<Metadata> {
  const { locale, story } = await load(params);
  const other: Locale = locale === "es" ? "en" : "es";
  return {
    title: `${story.text[locale].title} · Chimbote`,
    description: story.text[locale].intro,
    alternates: {
      languages: {
        [locale]: getStoryPath(story.id, locale),
        [other]: getStoryPath(story.id, other),
      },
    },
    // Keep development samples out of search engines.
    robots: story.isDevSample ? { index: false, follow: false } : undefined,
  };
}

// The page itself does not read the URL. It passes the params promise to
// StoryContent inside <Suspense>, as Next.js 16 recommends for URL data.
export default function StoryPage({ params }: PageProps<"/[locale]/stories/[slug]">) {
  return (
    <Suspense fallback={<main className={styles.page} aria-busy="true" />}>
      <StoryContent params={params} />
    </Suspense>
  );
}

async function StoryContent({ params }: { params: PageProps<"/[locale]/stories/[slug]">["params"] }) {
  const { locale, story } = await load(params);
  const t = story.text[locale];
  const l = labels[locale];
  const other: Locale = locale === "es" ? "en" : "es";

  return (
    <main className={styles.page}>
      <nav className={styles.topNav}>
        <Link href={`/${locale}`}>{l.backHome}</Link>
        {/* TEMPORARY: Oscar's shared header will own the language switch.
            Keep using getStoryPath(story.id, other) for the target URL. */}
        <Link href={getStoryPath(story.id, other)!} hrefLang={other} lang={other}>
          {l.switchTo}
        </Link>
      </nav>

      <article>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.intro}>{t.intro}</p>

        <figure className={styles.figure}>
          <Image
            src={story.image}
            alt={t.alt}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 960px) 100vw, 960px"
            className={styles.photo}
          />
          <figcaption className={styles.caption}>
            {story.isDevSample && <strong className={styles.devTag}>{l.devSample}</strong>}
            <span>{l.photoCredit}: {story.photoCredit}</span>
          </figcaption>
        </figure>

        <dl className={styles.meta}>
          <div>
            <dt>{l.place}</dt>
            <dd>{story.place}</dd>
          </div>
          {t.approxDate && (
            <div>
              <dt>{l.date}</dt>
              <dd>{t.approxDate}</dd>
            </div>
          )}
        </dl>

        <div className={styles.body}>
          {t.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className={styles.contributor}>— {story.contributor}</p>
        </div>
      </article>
    </main>
  );
}
