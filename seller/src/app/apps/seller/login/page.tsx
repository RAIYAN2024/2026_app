"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, Input } from "antd";
import { Eye, EyeOffIcon } from "lucide-react";
import Link from "next/link";
import { MainHeader } from "@/components/header/main";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { LoginData, LoginSchema } from "@/validation/auth/login";
import Features from "@/components/section/features";
export default function Login() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    shouldFocusError: false,
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const onLogin = async (data: LoginData) => {
    console.log(data);
  };
  return (
    <>
      <MainHeader />
      <div className="container mx-auto mt-46 p-2 xl:px-15 relative">
        <div className="absolute top-0 hidden lg:block">
          <div className="xl:w-150 w-120">
            <span className="text-5xl font-bold font-sans leading-15">
              Become A Mozaifa Seller Today!
            </span>
          </div>

          <Image
            src="/account.png"
            alt=""
            width={350}
            height={350}
            priority
            quality={75}
          />
        </div>
        <div className="flex justify-center items-center lg:justify-end">
          <div className="max-w-120 w-full h-96">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  Login with Password
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form layout="vertical" onFinish={handleSubmit(onLogin)}>
                  <Controller
                    name="identifier"
                    control={control}
                    render={({ field, fieldState }) => (
                      <div className="identifier mb-4">
                        <Input
                          {...field}
                          aria-label="Identifier"
                          size="large"
                          status={fieldState.error ? "error" : undefined}
                          placeholder="Email Or Phone"
                          className="text-lg!"
                        />
                      </div>
                    )}
                  />
                  <Controller
                    name="password"
                    control={control}
                    render={({ field, fieldState }) => (
                      <div className="password md:mb-8 mb-5">
                        <Input.Password
                          {...field}
                          aria-label="Password"
                          iconRender={(visible) =>
                            visible ? (
                              <Eye size={20} color="#595959" />
                            ) : (
                              <EyeOffIcon size={20} color="#595959" />
                            )
                          }
                          size="large"
                          status={fieldState.error ? "error" : undefined}
                          placeholder="Password"
                          className="text-lg!"
                        />

                        <span className="text-base text-red-500">
                          {fieldState.error?.message}
                        </span>
                      </div>
                    )}
                  />

                  <div className="action">
                    <Button
                      size="lg"
                      isPending={false}
                      className="w-full md:text-lg text-base"
                    >
                      Login
                    </Button>

                    {/* <div className="term md:py-7 py-5">
                      By clicking Login, you agree to these Terms & Conditions
                      and Privacy Policy
                    </div> */}
                  </div>
                </Form>
              </CardContent>
              <div className="flex flex-col px-6 gap-6">
                <p className="text-sm  text-gray-500">
                  By clicking Login, you agree to these Terms & Conditions and
                  Privacy Policy
                </p>
                <div className="flex flex-col justify-center items-center gap-3 text-sm font-sans">
                  <p>Forgot Password?</p>
                  <p>
                    Don't have an account?{" "}
                    <Link href="/apps/seller/signup">Sign Up</Link>
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Features />
    </>
  );
}
