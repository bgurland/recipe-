import { useTranslations } from "next-intl";
import { Link } from "@/navigation";

const pages = [
  {
    href: "/what-is-rectal-prolapse",
    titleKey: "card1Title",
    descKey: "card1Desc",
    icon: "🔍",
    color: "rose",
  },
  {
    href: "/related-conditions",
    titleKey: "card2Title",
    descKey: "card2Desc",
    icon: "🔗",
    color: "amber",
  },
  {
    href: "/obstructed-defecation",
    titleKey: "card3Title",
    descKey: "card3Desc",
    icon: "💡",
    color: "orange",
  },
  {
    href: "/combined-prolapse",
    titleKey: "card4Title",
    descKey: "card4Desc",
    icon: "🩺",
    color: "rose",
  },
  {
    href: "/treatment",
    titleKey: "card5Title",
    descKey: "card5Desc",
    icon: "⚕️",
    color: "amber",
  },
  {
    href: "/faq",
    titleKey: "card6Title",
    descKey: "card6Desc",
    icon: "❓",
    color: "orange",
  },
] as const;

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-rose-700 mb-3">{t("title")}</h1>
        <p className="text-lg text-stone-600 max-w-xl mx-auto">{t("subtitle")}</p>
      </div>

      {/* Welcome card */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-10">
        <h2 className="text-xl font-semibold text-amber-900 mb-3">{t("welcomeHeading")}</h2>
        <p className="text-stone-700 mb-3">{t("welcomeText")}</p>
        <p className="text-stone-700">{t("welcomeText2")}</p>
      </div>

      {/* Topic grid */}
      <h2 className="text-xl font-semibold text-stone-700 mb-5">{t("exploreTopics")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {pages.map(({ href, titleKey, descKey, icon }) => (
          <Link
            key={href}
            href={href}
            className="bg-white border border-stone-200 rounded-xl p-5 hover:border-rose-300 hover:shadow-md transition-all group"
          >
            <div className="text-2xl mb-3">{icon}</div>
            <h3 className="font-semibold text-stone-800 group-hover:text-rose-700 mb-2 leading-snug">
              {t(titleKey)}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">{t(descKey)}</p>
          </Link>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="bg-stone-100 border border-stone-200 rounded-xl p-5">
        <p className="text-sm text-stone-600 text-center">{t("disclaimer")}</p>
      </div>
    </div>
  );
}
