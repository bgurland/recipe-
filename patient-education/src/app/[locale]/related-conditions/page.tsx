import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import VideoEmbed from "@/components/VideoEmbed";

// Replace PLACEHOLDER with a real YouTube video ID when available.
const VIDEO_ID = "PLACEHOLDER";

export default function RelatedConditionsPage() {
  const t = useTranslations("relatedConditions");
  const tc = useTranslations("common");

  const rectoceleSymptoms = [
    t("rectoceleSymptom1"),
    t("rectoceleSymptom2"),
    t("rectoceleSymptom3"),
    t("rectoceleSymptom4"),
  ];

  const enteroceleSymptoms = [
    t("enteroceleSymptom1"),
    t("enteroceleSymptom2"),
    t("enteroceleSymptom3"),
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="mb-4">{t("title")}</h1>
      <p className="text-lg text-stone-600 mb-6 leading-relaxed">{t("heroText")}</p>

      <VideoEmbed videoId={VIDEO_ID} title={t("title")} />

      {/* Internal rectal prolapse */}
      <section className="mt-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-8 rounded-full bg-rose-500" />
          <h2>{t("internalTitle")}</h2>
        </div>
        <p className="text-stone-700 mb-3">{t("internalP1")}</p>
        <p className="text-stone-700 mb-3">{t("internalP2")}</p>
        <p className="text-stone-700">{t("internalP3")}</p>
      </section>

      {/* Rectocele */}
      <section className="mt-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-8 rounded-full bg-amber-500" />
          <h2>{t("rectoceleTitle")}</h2>
        </div>
        <p className="text-stone-700 mb-3">{t("rectoceleP1")}</p>
        <p className="text-stone-700 mb-4">{t("rectoceleP2")}</p>
        <ul className="space-y-2 mb-4">
          {rectoceleSymptoms.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
        <p className="text-stone-700">{t("rectoceleP3")}</p>
      </section>

      {/* Enterocele */}
      <section className="mt-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-8 rounded-full bg-orange-500" />
          <h2>{t("enteroceleTitle")}</h2>
        </div>
        <p className="text-stone-700 mb-3">{t("enteroceleP1")}</p>
        <p className="text-stone-700 mb-4">{t("enteroceleP2")}</p>
        <ul className="space-y-2 mb-4">
          {enteroceleSymptoms.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-orange-400 flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
        <p className="text-stone-700">{t("enteroceleP3")}</p>
      </section>

      {/* Note */}
      <section className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5">
        <h2 className="mb-3 text-amber-900">{t("noteHeading")}</h2>
        <p className="text-stone-700">{t("noteP1")}</p>
      </section>

      <div className="mt-10">
        <Link href="/" className="text-rose-700 hover:underline font-medium">
          {tc("backToHome")}
        </Link>
      </div>
    </article>
  );
}
