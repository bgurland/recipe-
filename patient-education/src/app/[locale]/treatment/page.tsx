import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import VideoEmbed from "@/components/VideoEmbed";

// Replace PLACEHOLDER with a real YouTube video ID when available.
const VIDEO_ID = "PLACEHOLDER";

export default function TreatmentPage() {
  const t = useTranslations("treatment");
  const tc = useTranslations("common");

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="mb-4">{t("title")}</h1>

      {/* Placeholder banner */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-5 mb-8">
        <div className="flex items-start gap-3">
          <svg className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h2 className="text-amber-900 mb-2">{t("placeholderHeading")}</h2>
            <p className="text-stone-700 mb-2">{t("placeholderText")}</p>
            <p className="text-stone-700">{t("placeholderText2")}</p>
          </div>
        </div>
      </div>

      <VideoEmbed videoId={VIDEO_ID} title={t("title")} />

      {/* Overview */}
      <section className="mt-8">
        <h2 className="mb-3">{t("overviewHeading")}</h2>
        <p className="text-stone-700">{t("overviewP1")}</p>
      </section>

      {/* Rectopexy */}
      <section className="mt-8">
        <h2 className="mb-3">{t("surgeryHeading")}</h2>
        <p className="text-stone-700 mb-3">{t("surgeryP1")}</p>
        <p className="text-stone-700">{t("surgeryP2")}</p>
      </section>

      {/* Recovery */}
      <section className="mt-8">
        <h2 className="mb-3">{t("recoveryHeading")}</h2>
        <p className="text-stone-700">{t("recoveryP1")}</p>
      </section>

      {/* Coming soon note */}
      <div className="mt-8 bg-stone-100 border border-stone-200 rounded-xl p-4">
        <p className="text-stone-600 text-sm italic">{t("moreInfoNote")}</p>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-rose-700 hover:underline font-medium">
          {tc("backToHome")}
        </Link>
      </div>
    </article>
  );
}
