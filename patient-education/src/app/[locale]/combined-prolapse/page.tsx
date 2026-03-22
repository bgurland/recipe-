import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import VideoEmbed from "@/components/VideoEmbed";

// Replace PLACEHOLDER with a real YouTube video ID when available.
const VIDEO_ID = "PLACEHOLDER";

export default function CombinedProlapsePage() {
  const t = useTranslations("combinedProlapse");
  const tc = useTranslations("common");

  const prolapseTypes = [
    { titleKey: "type1Title", descKey: "type1Desc" },
    { titleKey: "type2Title", descKey: "type2Desc" },
    { titleKey: "type3Title", descKey: "type3Desc" },
    { titleKey: "type4Title", descKey: "type4Desc" },
    { titleKey: "type5Title", descKey: "type5Desc" },
  ] as const;

  const causes = [
    t("cause1"),
    t("cause2"),
    t("cause3"),
    t("cause4"),
    t("cause5"),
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
        <p className="text-stone-700 mb-4">{t("section1P1")}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prolapseTypes.map(({ titleKey, descKey }) => (
            <div key={titleKey} className="bg-white border border-stone-200 rounded-xl p-4">
              <h3 className="font-semibold text-rose-700 mb-1 text-sm">{t(titleKey)}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{t(descKey)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section2Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section2P1")}</p>
        <ul className="space-y-2 mb-4">
          {causes.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
              {c}
            </li>
          ))}
        </ul>
        <p className="text-stone-700">{t("section2P2")}</p>
      </section>

      {/* Section 3 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section3Heading")}</h2>
        <p className="text-stone-700 mb-4">{t("section3P1")}</p>
        <ul className="space-y-2">
          {symptoms.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-2 h-2 rounded-full bg-rose-400 flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* Section 4 */}
      <section className="mt-8">
        <h2 className="mb-3">{t("section4Heading")}</h2>
        <p className="text-stone-700 mb-3">{t("section4P1")}</p>
        <p className="text-stone-700">{t("section4P2")}</p>
      </section>

      {/* Section 5 */}
      <section className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5">
        <h2 className="mb-3 text-amber-900">{t("section5Heading")}</h2>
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
