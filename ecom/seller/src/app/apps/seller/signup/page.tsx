"use client";

import Header from "@/components/header/auth";
import Features from "@/components/section/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "antd";

export default function Signup() {
  return (
    <>
      <Header />
      <div className="container mx-auto p-2">
        <div className="flex justify-center lg:px-24">
          <div className="max-w-120 w-full h-100 mt-48">
            <Card>
              <CardHeader>
                <CardTitle className="font-sans font-bold sm:text-2xl text-base">
                  Sign up as a Mozaifa Seller
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="space-y-5">
                    <div className="email">
                      <Input size="large" />
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Features />
    </>
  );
}
