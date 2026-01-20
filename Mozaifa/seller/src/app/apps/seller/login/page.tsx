"use client";

import Header from "@/components/Header/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, Input } from "antd";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, LoginSchema } from "@/validations/auth/login";
import { useLoginMutation } from "@/store/api/authApi";
import { useRouter } from "next/navigation";

export default function Login() {
  const t = useTranslations();
  const { control, handleSubmit, reset } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });
  const [login] = useLoginMutation();
  const router = useRouter();
  const onSubmit = handleSubmit(async (data: LoginFormData) => {
    try {
      const res = await login(data).unwrap();
      if (res.success) {
        reset();
        setTimeout(() => {
          router.push("/");
        }, 1000);
      }
    } catch (error: any) {}
  });
  return (
    <>
      <Header />
      <div className="container mx-auto p-2">
        <div className="flex justify-center">
          <div className="max-w-120 w-full md:mt-26 mt-20">
            <Card>
              <CardHeader>
                <CardTitle className="md:text-2xl text-lg font-bold font-sans">
                  {t("Auth.Login.Title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form layout="vertical" onFinish={onSubmit}>
                  <Controller
                    name="identifier"
                    control={control}
                    render={({ field }) => (
                      <div className="identifier mb-4">
                        <Input
                          placeholder={t("Auth.Login.Placeholder.username")}
                          size="large"
                          {...field}
                        />
                      </div>
                    )}
                  />

                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <div className="password mb-8">
                        <Input.Password
                          placeholder={t("Auth.Login.Placeholder.password")}
                          size="large"
                          {...field}
                        />
                      </div>
                    )}
                  />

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
                      <p className="text-sm text-gray-600! text-center font-sans">
                        {t("Auth.Login.info.no_account")}{" "}
                        <Link
                          href="/apps/seller/signup"
                          className="text-slate-950!"
                        >
                          {t("Auth.Login.info.create")}
                        </Link>
                      </p>
                    </div>
                  </div>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      {/* <footer className="fixed bottom-0 w-full h-8">
        <div className="container mx-auto text-center font-sans text-gray-500">
          Mozaifa © {new Date().getFullYear()}. All rights reserved.
        </div>
      </footer> */}
    </>
  );
}
