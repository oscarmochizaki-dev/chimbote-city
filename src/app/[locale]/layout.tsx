// TEMPORARY root layout for the sandbox.
// In the real repo Oscar owns the layout (header, nav, footer, language switch).
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/locales";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
