"use client";

import { SetLocale } from "@/i18n/setLocale";
import { useHotkeys } from "@mantine/hooks";

export default function KeySort({ children }: { children: React.ReactNode }) {
  useHotkeys([
    // ["ctrl+s", () => console.log("ctrl+s")],
    ["ctrl+b", () => SetLocale("bn-BD")],
    ["ctrl+e", () => SetLocale("en-BD")],
  ]);
  return <>{children}</>;
}
