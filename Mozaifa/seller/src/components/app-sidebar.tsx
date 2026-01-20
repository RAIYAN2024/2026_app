"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { SidebarData } from "@/data/sidebar";
import { NavMain } from "./nav-main";
import Image from "next/image";
import { Bell } from "lucide-react";
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const t = useTranslations("");
  const pathname = usePathname();
  const sidebarData = SidebarData(pathname, t);
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="py-5">
        <div className="flex flex-row gap-2 items-center  overflow-hidden group-data-[collapsible=icon]:mx-1">
          <div className="shrink-0">
            <Image
              src="/main_logo3.png"
              alt="logo"
              width={40}
              height={40}
              priority
              className="rounded-full"
            />
          </div>

          <div className="shrink-0 flex flex-col  group-data-[collapsible=icon]:hidden">
            <h1 className="text-xl font-extrabold font-sans">Mozaifa Seller</h1>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {sidebarData.map((item, index) => (
          <NavMain item={item} key={index} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <Bell className="group-data-[collapsible=icon]:mx-3" size={21} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
