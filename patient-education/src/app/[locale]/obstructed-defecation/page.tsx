import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import VideoEmbed from "@/components/VideoEmbed";

// Replace PLACEHOLDER with a real YouTube video ID when available.
const VIDEO_ID = "PLACEHOLDER";

export default function ObstructedDefecationPage() {
  const t = useTranslations("obstructedDefecation");
  const tc = useTranslations("common");

  const symptoms = [
    t("symptom1"),
    t("symptom2"),
    t("symptom3"),
    t("symptom4"),
    t("symptom5"),
    t("symptom6"),
    t("symptom7"),
  ];

  const managementTips = [
    t("management1"),
    t("management2"),
    t("management3"),
    t("management4"),
    t("management5"),
    t("management6"),
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="mb-4">{t("title")}</h1>
      <p className="text-lg text-stone-600 mb-6 leading-relaxed">{t("heroText")}</p>

      <VideoEmbed videoId={VIDEO_ID} title={t("title")} />

      {/* Section 1 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section1Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section1P1")}</p>
        <div className="space-y-3 mb-4">
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-4">
            <h3 className="font-semibold text-rose-800 mb-1">{t("cause1Title")}</h3>
            <p className="text-stone-700 text-sm">{t("cause1Desc")}</p>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <h3 className="font-semibold text-amber-800 mb-1">{t("cause2Title")}</h3>
            <p className="text-stone-700 text-sm">{t("cause2Desc")}</p>
          </div>
        </div>
        <p className="text-stone-700">{t("section1P2")}</p>
      </section>

      {/* Section 2 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section2Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section2P1")}</p>
        <ul className="space-y-2">
          {symptoms.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-rose-400 flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* Section 3 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section3Heading")}</h2>
        <p className="text-stone-700">{t("section3P1")}</p>
      </section>

      {/* Section 4 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section4Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section4P1")}</p>
        <ul className="space-y-3">
          {managementTips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3 bg-white border border-stone-100 rounded-lg p-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-stone-700 text-sm">{tip}</span>
            </li>
          ))}
        </ul>
        <p className="text-stone-600 text-sm mt-4 italic">{t("section4P2")}</p>
      </section>

      {/* Section 5 */}
      <section className="mt-8 bg-rose-50 border border-rose-100 rounded-xl p-5">
        <h2 className="mb-3 text-rose-800">{t("section5Heading")}</h2>
        <p className="text-stone-700">{t("section5P1")}</p>
      </section>

      <div className="mt-10">
        <Link href="/" className="text-rose-700 hover:underline font-medium">
          {tc("backToHome")}
        </Link>
      </div>
    </article>
  );
}
