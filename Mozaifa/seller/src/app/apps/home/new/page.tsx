"use client";
import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Image from "next/image";
import Link from "next/link";
import { useMeQuery } from "@/store/api/authApi";
import { useLocale } from "next-intl";
import { useState } from "react";

export default function Home() {
  const locale = useLocale();
  const { data, isLoading } = useMeQuery();
  const storeName = data?.store?.store_name?.[locale.split("-")[0]] || "";
  const [isLoadingImage, setIsLoadingImage] = useState(false);
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2 mt-2">
            <Card className="lg:max-w-150 w-full">
              <CardContent className="px-4">
                <div className="flex md:flex-row md:items-center flex-col gap-4">
                  <div className="shrink-0 relative">
                    <Image
                      src="/default_shop.svg"
                      alt="logo"
                      width={70}
                      height={70}
                      priority
                      fetchPriority="high"
                      className="rounded-full size-20"
                      onLoad={() => setIsLoadingImage(true)}
                    />
                    {(isLoading || !isLoadingImage) && (
                      <div className="absolute inset-0 rounded-full size-20 skeleton" />
                    )}
                  </div>
                  <div className="relative inline-block h-7 lg:w-120 w-full">
                    <Link
                      href="#"
                      className="sm:text-xl text-base font-bold truncate transition-opacity"
                    >
                      {storeName}
                    </Link>

                    {isLoading && (
                      <div className="absolute inset-0 h-full  rounded-xl w-full skeleton" />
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

function CardSkeleton() {
  return (
    <Card className="lg:max-w-150 w-full">
      <CardContent className="px-4">
        <div className="flex md:flex-row md:items-center flex-col gap-4">
          <div className="shrink-0">
            <div className="size-17.5 bg-gray-200 rounded-full"></div>
          </div>
          <div className="w-full h-7 bg-gray-200 rounded"></div>
        </div>
      </CardContent>
    </Card>
  );
}
