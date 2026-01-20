import { useScrollIntoView } from "@mantine/hooks";
import {
  ArrowDownIcon,
  Blocks,
  Bot,
  ChartPie,
  Film,
  MessageCircle,
  Settings2,
} from "lucide-react";
import { useLocale } from "next-intl";

const features = [
  {
    icon: Settings2,
    title: "Customizable Layouts",
    description:
      "Design your space with drag-and-drop simplicity—create grids, lists, or galleries in seconds.",
  },
  {
    icon: Blocks,
    title: "Interactive Widgets",
    description:
      "Embed polls, quizzes, or forms to keep your audience engaged.",
  },
  {
    icon: Bot,
    title: "AI-Powered Tools",
    description:
      "Generate summaries, auto-format content, or translate into multiple languages seamlessly.",
  },
  {
    icon: Film,
    title: "Media Integrations",
    description:
      "Connect with Spotify, Instagram, or your own media library for dynamic visuals and sound.",
  },
  {
    icon: ChartPie,
    title: "Advanced Analytics",
    description:
      "Track engagement, clicks, and user activity with intuitive charts and reports.",
  },
  {
    icon: MessageCircle,
    title: "Seamless Collaboration",
    description:
      "Comment, tag, and assign tasks directly within your documents.",
  },
];

const Features = () => {
  const { scrollIntoView, targetRef } = useScrollIntoView<HTMLDivElement>({
    offset: 60,
  });
  const locale = useLocale();
  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div>
        <div className="py-5 flex items-center justify-center">
          <button
            onClick={() => scrollIntoView({ alignment: "center" })}
            className="flex items-center justify-center rounded-xl bg-slate-950 text-white px-4 py-2.5 text-sm sm:text-base cursor-pointer"
          >
            {locale === "en-BD"
              ? "Scroll down to explore more"
              : "আরও অনুসন্ধানের জন্য নিচে স্ক্রোল করুন"}
            <ArrowDownIcon className="w-5 h-5 ml-2 animate-bounce " />
          </button>
        </div>
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-center">
          New Seller Benefits
        </h2>
        <div
          className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-(--breakpoint-lg) mx-auto px-6 "
          ref={targetRef}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col bg-white card-shadow rounded-xl py-6 px-5"
            >
              <div className="mb-4 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <feature.icon className="size-5" />
              </div>
              <span className="text-lg font-semibold">{feature.title}</span>
              <p className="mt-1 text-foreground/80 text-[15px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
