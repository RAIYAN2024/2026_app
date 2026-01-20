"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useMeQuery } from "@/store/api/Auth";
import clsx from "clsx";
import { useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const locale = useLocale();
  const [imageLoaded, setImageLoaded] = useState(false);
  const { data, isLoading } = useMeQuery();
  const { store } = data ?? {};
  const storeName = store?.store_name?.[locale.split("-")[0] as "en" | "bn"];
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2">
            <Card className="lg:max-w-150 w-full">
              <CardContent>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
                  {/* Logo */}
                  <div className="relative size-20 shrink-0">
                    {(isLoading || !imageLoaded) && (
                      <div className="skeleton size-20 absolute inset-0 rounded-full z-10" />
                    )}
                    <Image
                      src={store?.store_logo || "/default_shop.svg"}
                      width={80}
                      height={80}
                      alt={store?.store_name?.en ?? ""}
                      className="rounded-full"
                      priority
                      onLoad={() => setImageLoaded(true)}
                    />
                  </div>
                  <button className="btn btn-neutral focus:outline-none shadow-none  ">
                    Add New
                  </button>

                  <div className="relative lg:w-120 h-6.25">
                    <Link href="#" title={storeName}>
                      <h2
                        className={clsx(
                          "sm:text-xl text-base font-bold lg:truncate wrap-break-word transition-opacity h-full",
                          isLoading ? "opacity-0" : "opacity-100"
                        )}
                      >
                        {storeName}
                      </h2>
                    </Link>

                    {isLoading && (
                      <Skeleton className="absolute inset-0  rounded-full z-10 w-full h-6.25" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
