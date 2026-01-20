"use client";

import { ChevronDown, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  // SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import clsx from "clsx";
interface SideProps {
  title: string;
  url: string;
  icon: LucideIcon;
  items: { title: string; url: string; isActive?: boolean }[];
}
function matchPath(base: string, pathname: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}
export function NavMain({ item }: { item: SideProps }) {
  const { title, url, icon: Icon, items } = item;
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const baseMatch = matchPath(url, pathname);
    const subMatch = items?.some((sub) => matchPath(sub.url, pathname));
    return baseMatch || subMatch;
  }, [url, pathname, items]);
  return (
    <SidebarGroup>
      {/* <SidebarGroupLabel>Platform</SidebarGroupLabel> */}
      <SidebarMenu>
        <Collapsible
          key={item.title}
          asChild
          defaultOpen={isActive}
          className="group/collapsible"
        >
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton
                tooltip={item.title}
                className={clsx("text-slate-600", {
                  "bg-accent text-slate-950": isActive,
                })}
              >
                <i>
                  <Icon size={21} />
                </i>
                <span>{item.title}</span>
                <ChevronDown className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {item.items?.map((subItem) => (
                  <SidebarMenuSubItem key={subItem.title}>
                    <SidebarMenuSubButton
                      asChild
                      className={clsx("text-[13px] font-sans", {
                        "bg-accent font-bold": subItem.isActive,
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
  );
}
