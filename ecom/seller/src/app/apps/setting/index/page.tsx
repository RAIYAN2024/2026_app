"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Link from "next/link";

export default function Setting() {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />

        <SidebarInset>
          <div className="md:mx-4 p-2">
            Setting Content
            <Link href="/">Home</Link>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
