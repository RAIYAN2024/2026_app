"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Form, Input } from "antd";
import React, { useEffect, useState } from "react";
import { loginSchema, LoginData } from "@/validations/login";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import AuthHeader from "@/components/header/auth";
import { useTranslations } from "next-intl";
import { useLoginMutation } from "@/store/api/Auth";
import { useRouter, useSearchParams } from "next/navigation";
import Features from "@/components/section/auth";

export default function Login() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = React.useState("login");
  const [error, setError] = useState("");
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect_url") || "/apps/home/new";
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginData>({
    shouldFocusError: false,
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });
  const [onLogin] = useLoginMutation();
  const router = useRouter();
  const onSubmit = async (data: LoginData) => {
    try {
      const res = await onLogin(data).unwrap();
      if (res.success) {
        reset();
        setError("");
        setTimeout(() => {
          router.push(redirectUrl);
        }, 1500);
      }
    } catch (error: any) {
      setError(error?.data?.code || "Failed to login");
    }
  };

  // useEffect(() => {
  //   const fetchCsrf = async () => {
  //     await fetch("http://localhost:3500/api/getCsrf", {
  //       method: "GET",
  //       credentials: "include", // ✅ crucial
  //     });
  //   };
  //   fetchCsrf();
  // }, []);

  return (
    <>
      <AuthHeader />
      <div className="container mx-auto p-2">
        <main className="flex justify-center lg:px-24">
          <div className="max-w-120 w-full h-100">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="login" className="md:mt-48 mt-25">
                <Card className="gap-4">
                  <CardHeader>
                    <CardTitle className="font-sans font-bold sm:text-2xl text-base">
                      {t("Auth.Login.Title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="input-section space-y-4 mb-8">
                        <Controller
                          name="identifier"
                          control={control}
                          render={({ field }) => (
                            <div>
                              <Input
                                status={errors.identifier ? "error" : undefined}
                                {...field}
                                placeholder={t(
                                  "Auth.Login.Placeholder.username"
                                )}
                                size="large"
                              />
                              {(errors.identifier?.message || error) && (
                                <span className="text-red-500 block mt-1">
                                  {errors.identifier
                                    ? t(
                                        `Validations.Login.${errors.identifier?.message}`
                                      )
                                    : t(`Error.${error}`)}
                                </span>
                              )}
                            </div>
                          )}
                        />

                        <Controller
                          name="password"
                          control={control}
                          render={({ field }) => (
                            <div>
                              <Input.Password
                                status={errors.password ? "error" : undefined}
                                {...field}
                                type="password"
                                placeholder={t(
                                  "Auth.Login.Placeholder.password"
                                )}
                                size="large"
                              />
                              {errors.password && (
                                <span className="text-red-500 block mt-1">
                                  {t(
                                    `Validations.Login.${errors.password.message}`
                                  )}
                                </span>
                              )}
                            </div>
                          )}
                        />
                      </div>

                      <div className="action-section flex flex-col gap-8">
                        <Button
                          className="w-full sm:text-lg text-base"
                          type="submit"
                          size="lg"
                        >
                          {t("Auth.Login.Button")}
                        </Button>
                        <div className="text-sm/5!  text-gray-600 leading-relaxed ">
                          {t("Auth.Privacy.click_login")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-sans  hover:underline"
                          >
                            {t("Auth.Privacy.terms")}
                          </a>{" "}
                          {t("Auth.Privacy.and")}{" "}
                          <a
                            href="#"
                            className="text-slate-950! font-sans hover:underline"
                          >
                            {t("Auth.Privacy.privacy")}
                          </a>
                        </div>

                        <div className="flex flex-col gap-3">
                          <p className="text-center font-sans">
                            {t("Auth.Login.info.reset_password")}
                          </p>
                          <p className="text-sm text-gray-600 text-center font-sans">
                            {t("Auth.Login.info.no_account")}{" "}
                            <Link href="/apps/seller/signup">
                              {t("Auth.Login.info.create")}
                            </Link>
                          </p>
                        </div>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
      <Features />
    </>
  );
}
