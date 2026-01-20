"use client";

import { AppSidebar } from "@/components/app-sidebar";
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
import { Form, Input } from "antd";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
export default function Publish() {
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
                    <BreadcrumbLink asChild>
                      <Link href="/apps/product/manage">Manage</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Add Product</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-2xl font-semibold">Add Product</h1>
            </div>
            <Form>
              <div className="grid grid-cols-12 gap-2">
                <div className="lg:col-span-9 col-span-12 space-y-5">
                  <Card className="pt-2 gap-0">
                    <CardHeader className="md:px-5 px-4">
                      <CardTitle className="text-[21px] font-medium leading-[33.5px]">
                        Basic Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="md:px-5 px-4">
                      <div className="name space-y-3">
                        <div className="en">
                          <Label htmlFor="title_en" data-required>
                            Product Name (English)
                          </Label>
                          <Input id="title_en" maxLength={255} showCount />
                        </div>
                        <div className="bn">
                          <Collapsible className="group/toggle">
                            <CollapsibleContent className="mb-3">
                              <Input maxLength={255} showCount />
                            </CollapsibleContent>
                            <CollapsibleTrigger className="flex items-center space-y-0.5 focus:outline-none  cursor-pointer text-xs">
                              <span>Set Multi Language</span>
                              <ChevronDown
                                size={16}
                                className="group-data-[state=open]/toggle:rotate-180"
                              />
                            </CollapsibleTrigger>
                          </Collapsible>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/*Actions Card*/}
                  <Card className="py-4">
                    <CardContent className="md:px-5 px-4">
                      <div className="flex justify-end">
                        <Button size="sm">Submit</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Form>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
