// import SectionTitle from "../Common/SectionTitle";
// import SingleFeature from "./SingleFeature";
// import featuresData from "./featuresData";

// const Features = () => {
//   return (
//     <>
//       <section id="features" className="py-16 md:py-20 lg:py-28 ">
//         <div className="container mx-auto p-2">
//           <SectionTitle
//             title="Main Features"
//             paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
//             center
//           />

//           <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
//             {featuresData.map((feature, i) => (
//               <SingleFeature key={i} feature={feature} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Features;

import {
  Blocks,
  Bot,
  ChartPie,
  Film,
  MessageCircle,
  Settings2,
} from "lucide-react";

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
  return (
    <div className="flex items-center justify-center py-12 md:py-20 lg:py-20">
      <div>
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-center">
          {/* New Seller Benefits */}
          নতুন বিক্রেতার সুবিধা
        </h2>
        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-(--breakpoint-lg) mx-auto px-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col bg-white rounded-xl py-6 px-6"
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
