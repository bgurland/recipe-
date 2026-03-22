import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { locales, rtlLocales, type Locale } from "@/navigation";
import Nav from "@/components/Nav";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = rtlLocales.includes(locale as Locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans">
        <NextIntlClientProvider messages={messages}>
          <header>
            <Nav />
            <div className="bg-stone-100 border-b border-stone-200 flex justify-end px-4 py-1">
              <LanguageSwitcher />
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="bg-white border-t border-stone-200 mt-12">
            <div className="max-w-5xl mx-auto px-4 py-8 text-center text-sm text-stone-500">
              <p className="max-w-xl mx-auto">
                This site provides general educational information only and is not a substitute for
                professional medical advice. Always consult your healthcare provider about your own
                health.
              </p>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
