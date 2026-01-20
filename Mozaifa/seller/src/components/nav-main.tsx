"use client";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { ChevronDown, LucideIcon } from "lucide-react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import Link from "next/link";
import SidebarPopover from "./ui/sidebar-popover";
import { useMemo, useRef, useState } from "react";
import { useHover } from "@mantine/hooks";
import clsx from "clsx";
import { IconType } from "react-icons";
import { usePathname } from "next/navigation";
interface SidebarProps {
  title: string;
  url: string;
  icon: IconType;
  items: {
    title: string;
    url: string;
    isActive?: boolean;
    external?: boolean;
  }[];
}
function matchPath(base: string, pathname: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}
export function NavMain({ item }: { item: SidebarProps }) {
  const { title, url, icon: Icon, items } = item;
  const { state, isMobile } = useSidebar();
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const baseMatch = matchPath(url, pathname);
    const subMatch = items?.some((sub) => matchPath(sub.url, pathname));
    return baseMatch || subMatch;
  }, [pathname, url, items]);
  if (state === "collapsed" && !isMobile) {
    return (
      <SidebarPopover data={items} position="right-top" offset={0}>
        <SidebarGroup className="cursor-pointer -mb-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="group-data-[collapsible=icon]:mx-1.5">
                <i>
                  <Icon size={21} />
                </i>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarPopover>
    );
  }
  return (
    <>
      <SidebarGroup className="-mb-2">
        <SidebarMenu>
          <Collapsible
            asChild
            className="group/collapsible"
            defaultOpen={isActive}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton>
                  <i>
                    <Icon size={21} />
                  </i>
                  <span>{title}</span>
                  <ChevronDown className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub onClick={(e) => e.stopPropagation()}>
                  {items.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton
                        asChild
                        size="sm"
                        className={clsx({
                          "bg-accent font-semibold font-sans": subItem.isActive,
                        })}
                      >
                        <Link href={subItem.url} title={subItem.title}>
                          <span>{subItem.title}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarMenu>
      </SidebarGroup>
    </>
  );
}
