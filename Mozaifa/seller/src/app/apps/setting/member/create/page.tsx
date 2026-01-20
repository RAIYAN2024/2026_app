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
import { Form, Input, Select } from "antd";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
export default function CreateMember() {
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
                      <Link href="/apps/setting/index">Setting</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Add Member</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-2xl font-semibold">Add Member</h1>
            </div>
            <div className="space-y-5">
              <Card className="pt-3">
                <CardContent>
                  <Form layout="vertical" className="space-y-5">
                    <div className="role">
                      <Label data-required>Roles:</Label>
                      <Select
                        className="md:max-w-96! w-full"
                        options={[
                          { label: "Admin", value: "admin" },
                          { label: "User", value: "user" },
                          { label: "Seller", value: "seller" },
                          { label: "Customer", value: "customer" },
                          { label: "Guest", value: "guest" },
                        ]}
                        placeholder="Select role"
                      />
                    </div>

                    <div className="email">
                      <Label data-required>Email:</Label>
                      <Input
                        className="md:max-w-96! w-full"
                        placeholder="Enter email"
                      />
                    </div>

                    <div className="name">
                      <Label data-required>Name:</Label>
                      <Input
                        className="md:max-w-96! w-full"
                        placeholder="Enter name"
                      />
                    </div>

                    <div className="password">
                      <Label data-required>Password:</Label>
                      <Input
                        className="md:max-w-96! w-full"
                        placeholder="Enter password"
                      />
                    </div>
                  </Form>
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
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
