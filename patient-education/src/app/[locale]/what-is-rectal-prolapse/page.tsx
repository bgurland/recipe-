import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import VideoEmbed from "@/components/VideoEmbed";

// Replace PLACEHOLDER with a real YouTube video ID when available.
// Suggested search: "rectal prolapse patient education" on YouTube.
const VIDEO_ID = "PLACEHOLDER";

export default function WhatIsRectalProlapsePage() {
  const t = useTranslations("whatIsRectalProlapse");
  const tc = useTranslations("common");

  const riskFactors = [
    t("riskFactor1"),
    t("riskFactor2"),
    t("riskFactor3"),
    t("riskFactor4"),
    t("riskFactor5"),
    t("riskFactor6"),
  ];

  const symptoms = [
    t("symptom1"),
    t("symptom2"),
    t("symptom3"),
    t("symptom4"),
    t("symptom5"),
    t("symptom6"),
  ];

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="mb-4">{t("title")}</h1>
      <p className="text-lg text-stone-600 mb-6 leading-relaxed">{t("heroText")}</p>

      <VideoEmbed videoId={VIDEO_ID} title={t("title")} />

      {/* Section 1 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section1Heading")}</h2>
        <p className="text-stone-700 mb-3">{t("section1P1")}</p>
        <p className="text-stone-700">{t("section1P2")}</p>
      </section>

      {/* Section 2 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section2Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section2P1")}</p>
        <div className="space-y-3">
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-4">
            <h3 className="font-semibold text-rose-800 mb-1">{t("section2Type1Title")}</h3>
            <p className="text-stone-700 text-sm">{t("section2Type1Desc")}</p>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <h3 className="font-semibold text-amber-800 mb-1">{t("section2Type2Title")}</h3>
            <p className="text-stone-700 text-sm">{t("section2Type2Desc")}</p>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section3Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section3P1")}</p>
        <ul className="space-y-2 mb-4">
          {riskFactors.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-rose-400 flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
        <p className="text-stone-700">{t("section3P2")}</p>
      </section>

      {/* Section 4 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section4Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section4P1")}</p>
        <ul className="space-y-2 mb-4">
          {symptoms.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
        <p className="text-stone-700">{t("section4P2")}</p>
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
