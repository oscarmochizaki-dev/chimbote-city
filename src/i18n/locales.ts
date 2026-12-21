export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Interface labels. Oscar's shared i18n files will replace this later.
export const labels = {
  es: {
    backHome: "← Volver al inicio",
    photoCredit: "Foto",
    place: "Lugar",
    date: "Fecha aproximada",
    switchTo: "English",
    devSample: "Muestra de desarrollo: no publicar",
  },
  en: {
    backHome: "← Back to home",
    photoCredit: "Photo",
    place: "Place",
    date: "Approximate date",
    switchTo: "Español",
    devSample: "Development sample",
  },
} satisfies Record<Locale, Record<string, string>>;
