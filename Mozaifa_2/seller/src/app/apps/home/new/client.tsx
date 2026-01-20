"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useAccountQuery } from "@/store/api/authApi";
import Image from "next/image";
import clsx from "clsx";
export default function Home() {
  const { data, isLoading } = useAccountQuery();
  const storeName = data?.data.store.storeName.en;
  return (
    <div className="">
      <div className="store_info lg:max-w-150 w-full">
        <Card>
          <CardContent className="px-4">
            <div className="flex md:flex-row flex-col gap-4 md:items-center">
              {/* ✅ AVATAR — ALWAYS RENDERED (LCP TARGET) */}
              <div className="shrink-0 w-20 h-20 relative">
                {isLoading && (
                  <div className="absolute inset-0 skeleton h-20 md:w-20 w-full rounded-full" />
                )}
                <Image
                  src="https://lzd-img-global.slatic.net/3rd/q/aHR0cHM6Ly9zdGF0aWMtMDEuZGFyYXouY29tLmJkL290aGVyL3Nob3AvNzQxYzc2YjNlYjRkZTc2MmQ0YmQ2NzkzYjdjMTg0YWIucG5n_80x80q80.png_.webp"
                  alt="Avatar"
                  width={80}
                  height={80}
                  priority
                  className="rounded-full border"
                />
              </div>

              {/* ✅ TEXT — SKELETON ONLY */}
              <div className="relative h-6.5">
                {isLoading && (
                  <div
                    className={clsx(
                      "absolute inset-0 skeleton  md:w-118 w-full rounded-md",
                    )}
                  />
                )}
                <p className="md:text-lg  text-base md:font-bold font-medium md:w-118  line-clamp-1 truncate">
                  {storeName}1111111111111111111111111111111111111111
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
