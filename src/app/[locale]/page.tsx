// TEMPORARY home page, only so the story's "back home" link has a target.
// Oscar builds the real Home.
import Link from "next/link";
import { notFound } from "next/navigation";
import { stories } from "@/content/stories";
import { isLocale } from "@/i18n/locales";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main style={{ padding: "2rem" }}>
      <p>Sandbox home ({locale})</p>
      <ul>
        {stories.map((s) => (
          <li key={s.id}>
            <Link href={`/${locale}/stories/${s.text[locale].slug}`}>{s.text[locale].title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
