import { useTranslations } from "next-intl";

type VideoEmbedProps = {
  videoId?: string;
  platform?: "youtube" | "vimeo";
  title?: string;
};

export default function VideoEmbed({
  videoId,
  platform = "youtube",
  title = "Educational video",
}: VideoEmbedProps) {
  const t = useTranslations("common");

  const isPlaceholder = !videoId || videoId === "PLACEHOLDER";

  if (isPlaceholder) {
    return (
      <div className="my-6 rounded-xl overflow-hidden border border-amber-200 bg-amber-50">
        <div className="aspect-video flex flex-col items-center justify-center gap-3 p-8 text-center">
          <svg
            className="w-12 h-12 text-amber-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M4 8a2 2 0 012-2h9a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V8z"
            />
          </svg>
          <p className="text-amber-800 font-medium">{t("videoComingSoon")}</p>
          <p className="text-amber-700 text-sm max-w-xs">{t("videoPlaceholderNote")}</p>
        </div>
      </div>
    );
  }

  const src =
    platform === "vimeo"
      ? `https://player.vimeo.com/video/${videoId}?title=0&byline=0&portrait=0`
      : `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;

  return (
    <div className="my-6 rounded-xl overflow-hidden shadow-md">
      <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
          loading="lazy"
        />
      </div>
    </div>
  );
}
