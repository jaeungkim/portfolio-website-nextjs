import type { Metadata } from "next";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { DEFAULT_LOCALE } from "@/i18n/config";
import en from "@/i18n/dictionaries/en.json";
import ko from "@/i18n/dictionaries/ko.json";
import { pretendard } from "@/styles/fonts";
import "@/styles/globals.css";

const MESSAGES = [
  { locale: "ko", ...ko.notFound },
  { locale: "en", ...en.notFound },
];

export const metadata: Metadata = {
  title: `${ko.notFound.title} | ${en.notFound.title}`,
};

export default function GlobalNotFound() {
  return (
    <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
      <body className={pretendard.className}>
        <ThemeProvider>
          <main className="mx-auto flex min-h-screen max-w-md flex-col items-start justify-center gap-12 px-4">
            {MESSAGES.map(({ locale, title, description, home }) => (
              <section
                key={locale}
                lang={locale}
                className="flex flex-col items-start gap-4"
              >
                <h1 className="text-xl font-semibold">{title}</h1>
                <p className="text-sm text-muted-foreground">{description}</p>
                <a
                  href={`/${locale}`}
                  className="text-sm font-medium underline-offset-4 hover:underline"
                >
                  {home}
                </a>
              </section>
            ))}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
