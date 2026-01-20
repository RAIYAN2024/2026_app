"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
export default function Manage() {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="md:mx-4 p-2">
            <div className="title mt-2.5 mb-4.5 space-y-3.5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href="/">Home</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Manage Product</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-2xl font-semibold">Manage Product</h1>
            </div>
            <Card>
              <CardContent>
                <Item>
                  <ItemMedia variant="image">
                    <img
                      src="https://img.drz.lazcdn.com/static/bd/p/f4ad1bc0bcc3a06343f1bdb1661bb81e.jpg_200x200q80.jpg_.avif"
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>
                      4 SIM BD50 + Button 2.8 inch with Big Display Feature
                      Button Mobile Phone Powerful Network Super Design BT
                      Dailer Magic voice strong battery..Type C charger
                    </ItemTitle>
                    <ItemDescription>
                      4 SIM BD50 + Button 2.8 inch with Big Display Feature
                      Button Mobile Phone Powerful Network Super Design BT
                      Dailer Magic voice strong battery..Type C charger
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions className="flex gap-2">
                    <button>View</button>
                    <button>Edit</button>
                    <button>Delete</button>
                  </ItemActions>
                </Item>

                <Item>
                  <ItemMedia variant="image">
                    <img
                      src="https://img.drz.lazcdn.com/static/bd/p/f4ad1bc0bcc3a06343f1bdb1661bb81e.jpg_200x200q80.jpg_.avif"
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>
                      4 SIM BD50 + Button 2.8 inch with Big Display Feature
                      Button Mobile Phone Powerful Network Super Design BT
                      Dailer Magic voice strong battery..Type C charger
                    </ItemTitle>
                  </ItemContent>
                  <ItemActions className="flex gap-2">
                    <button>View</button>
                    <button>Edit</button>
                    <button>Delete</button>
                  </ItemActions>
                </Item>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
