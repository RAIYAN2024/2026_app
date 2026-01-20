"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useMeQuery } from "@/store/api/Auth";
import Link from "next/link";
import Loader from "@/components/loader/page";
import { useTranslations } from "next-intl";

export default function Account() {
  const { data, isLoading } = useMeQuery();
  const t = useTranslations();
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2">
            <div className="title space-y-3.5 mt-2.5 mb-3.5">
              <Breadcrumb className="">
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">
                        {t("Setting.Account.Breadcrumb.home")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/apps/setting/index">
                        {t("Setting.Account.Breadcrumb.setting")}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>

                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {t("Setting.Account.Breadcrumb.account_setting")}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <h2 className="text-xl font-bold font-sans">
                {t("Setting.Account.Breadcrumb.account_setting")}
              </h2>
            </div>
            <Card className="relative pb-36">
              {isLoading && (
                <div className="absolute inset-0 flex bg-white rounded-xl  justify-center items-center pointer-events-none">
                  <Loader />
                </div>
              )}
              <CardContent className="flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                  <p className="text-sm">
                    {t("Setting.Account.Label.login_email_address")}
                  </p>
                  <p className="text-sm">{data?.seller?.email ?? "Not Set"}</p>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-sm">
                    {t("Setting.Account.Label.login_phone_number")}
                  </p>
                  <p className="text-sm">{data?.seller?.phone ?? "Not Set"}</p>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-sm">
                    {t("Setting.Account.Label.password")}
                  </p>
                  <p className="text-sm">********</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
