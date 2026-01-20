// "use client";

// import clsx from "clsx";
// import { useWindowScroll } from "@mantine/hooks";
// import Link from "next/link";

// const Header = () => {
//   const [scroll] = useWindowScroll();

//   return (
//     <header
//       className={clsx(
//         "fixed top-0 left-0 right-0 z-50 w-full bg-white h-16 ",
//         scroll.y > 30
//           ? "bg-white/70 backdrop-blur-sm shadow-[10px_5px_10px_#f5f5f5]"
//           : "bg-white/95"
//       )}
//     >
//       <div className="container mx-auto">
//         <div className="flex justify-between items-center md:py-4.5 py-5 px-2">
//           <Link
//             href="/apps/seller"
//             className="md:text-xl text-base font-bold font-sans"
//           >
//             মোজাইফা সেলার হাব
//           </Link>
//           {/* <Switch /> */}
//           <div>English</div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

"use client";
import clsx from "clsx";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Radio } from "antd";
import {
  useClickOutside,
  useHotkeys,
  useMediaQuery,
  useWindowScroll,
} from "@mantine/hooks";
import { SetLocale } from "@/i18n/setLocale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
const languages = [
  {
    label: "English",
    value: "en-BD",
  },
  {
    label: "বাংলা",
    value: "bn-BD",
  },
];

export default function Header() {
  const [scroll] = useWindowScroll();
  const locale = useLocale();
  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 w-full bg-white h-16 ",
          scroll.y > 20 && "bg-white/70 backdrop-blur-sm header-shadow"
        )}
      >
        <div className="container mx-auto">
          <div className="flex justify-between items-center md:py-4 py-5 px-2">
            <Link
              href="/apps/seller"
              className="md:text-xl text-base  font-bold font-sans"
            >
              {locale === "en-BD" ? "Mozaifa Seller Hub" : "মোজাইফা সেলার হাব"}
            </Link>
            <Switch />
          </div>
        </div>
      </header>
    </>
  );
}

function Switch() {
  const locale = useLocale();
  const t = useTranslations("root");
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));
  const handleLocaleChange = (locale: string) => {
    SetLocale(locale);
    setOpen(false);
  };

  useHotkeys([
    ["esc", () => setOpen(false)],
    ["ctrl+e", () => SetLocale("en-BD")],
    ["ctrl+b", () => SetLocale("bn-BD")],
  ]);
  const isMobile = useMediaQuery("(min-width: 768px)");
  if (isMobile) {
    return (
      <>
        <div className="relative" ref={ref}>
          <div className="hidden md:block">
            <button
              className="font-sans text-base cursor-pointer flex items-center focus:outline-none"
              onClick={() => setOpen(!open)}
            >
              <span>{t("language")}</span>
              <ChevronDown size={20} />
            </button>
          </div>
          <div
            className={clsx(
              "absolute  right-0 bg-white rounded-md w-25 shadow-md border duration-300 z-20",
              open
                ? "opacity-100 translate-y-2.5"
                : "opacity-0 pointer-events-none"
            )}
          >
            <ul className="list-none py-1">
              {languages.map((language) => (
                <li
                  key={language.value}
                  className={clsx(
                    "font-sans text-sm cursor-pointer hover:bg-gray-100 p-1.5 flex justify-between items-center",
                    locale === language.value && "bg-gray-100"
                  )}
                  title={language.label}
                  onClick={() => handleLocaleChange(language.value)}
                >
                  <span>{language.label}</span>
                  <Check
                    size={15}
                    className={locale === language.value ? "block" : "hidden"}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="">
        <Drawer autoFocus open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <button className="font-sans text-base flex items-center focus:outline-none">
              <span>{t("language")}</span>
              <ChevronDown size={20} />
            </button>
          </DrawerTrigger>
          <DrawerContent className="h-96 bg-white">
            <DrawerHeader>
              <DrawerTitle className="text-xl font-sans">
                {/* Select Language */}
                {locale === "en-BD" ? "Select Language" : "ভাষা নির্বাচন করুন"}
              </DrawerTitle>
              <DrawerDescription className="text-sm font-sans">
                {/* Choose your preferred language */}
                {locale === "en-BD"
                  ? "Choose your preferred language"
                  : "আপনার পছন্দের ভাষা বেছে নিন"}
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex justify-center  p-5 text-lg!">
              <Radio.Group
                defaultValue={locale}
                options={languages.map((lang) => ({
                  label: lang.label,
                  value: lang.value,
                }))}
                className="flex! flex-col gap-2 "
                onChange={(e) => handleLocaleChange(e.target.value)}
              />
            </div>
            <DrawerFooter>
              <DrawerClose>
                <span className="sr-only">Close</span>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
}
