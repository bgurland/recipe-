import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import AccordionItem from "@/components/AccordionItem";

export default function FAQPage() {
  const t = useTranslations("faq");
  const tc = useTranslations("common");

  const faqs = Array.from({ length: 10 }, (_, i) => ({
    question: t(`q${i + 1}` as Parameters<typeof t>[0]),
    answer: t(`a${i + 1}` as Parameters<typeof t>[0]),
  }));

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="mb-4">{t("title")}</h1>
      <p className="text-lg text-stone-600 mb-8 leading-relaxed">{t("intro")}</p>

      <div className="space-y-3">
        {faqs.map(({ question, answer }, i) => (
          <AccordionItem key={i} question={question} answer={answer} />
        ))}
      </div>

      <div className="mt-10">
        <Link href="/" className="text-rose-700 hover:underline font-medium">
          {tc("backToHome")}
        </Link>
      </div>
    </article>
  );
}
