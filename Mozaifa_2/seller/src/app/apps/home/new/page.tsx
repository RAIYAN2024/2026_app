import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Client from "./client";
import Client2 from "./client2";
import { AppSidebar } from "@/components/app-sidebar";
export default async function Home() {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2">
            <Client />
            <Client2 load={false} />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
