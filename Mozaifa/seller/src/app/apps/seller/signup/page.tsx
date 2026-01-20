"use client";

import Header from "@/components/Header/page";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyLabel } from "@/components/ui/label";
import { Tabs } from "@/components/ui/tabs";
import { TabsContent } from "@radix-ui/react-tabs";
import { Form, Input, Radio } from "antd";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";
import { toast, Toaster } from "sonner";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useResend } from "@/hooks/use-resend";
import { SignupData, SignupSchema } from "@/validations/auth/signup";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import clsx from "clsx";
import {
  useSendSignupOtpMutation,
  useSignupMutation,
  useVerifySignupOtpMutation,
} from "@/store/api/authApi";
interface Props {
  setStep: (step: string) => void;
  isResend?: boolean;
  start: () => void;
  countdown?: number;
}

export default function Signup() {
  const [step, setStep] = useState("step-1");
  const { isResend, countdown, start, reset } = useResend(60);
  const methods = useForm<SignupData>({
    mode: "all",
    shouldFocusError: false,
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      email: "",
      otp: "",
      seller_type: "individual",
      store_name: { en: "", bn: "" },
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });
  return (
    <>
      <Header />
      <div className="container mx-auto p-2">
        <div className="flex justify-center">
          <div className="max-w-120 w-full md:mt-26 mt-20">
            <FormProvider {...methods}>
              <Tabs value={step} onValueChange={setStep}>
                <TabsContent value="step-1">
                  <SentOTP
                    setStep={setStep}
                    isResend={isResend}
                    start={start}
                    countdown={countdown}
                  />
                </TabsContent>
                <TabsContent value="step-2">
                  <VerifyOTP
                    setStep={setStep}
                    isResend={isResend}
                    start={start}
                    countdown={countdown}
                  />
                </TabsContent>

                <TabsContent value="step-3">
                  <SetupStore />
                </TabsContent>
              </Tabs>
            </FormProvider>
          </div>
        </div>
      </div>
      <Toaster />
    </>
  );
}

function SentOTP({ setStep, isResend, start, countdown }: Props) {
  const t = useTranslations();
  const { control, trigger, getValues } = useFormContext<SignupData>();
  const [sendOtp] = useSendSignupOtpMutation();
  const onSubmit = async () => {
    const isValid = await trigger("email");
    if (!isValid) return;
    try {
      const email = getValues("email");
      const res = await sendOtp({ email }).unwrap();
      if (res.success) {
        start();
        setStep("step-2");
      }
    } catch (error: any) {
      toast.error(error?.data?.message);
    }
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="md:text-2xl text-lg font-bold">
            {t("Auth.Signup.Step-1.Title")}
          </CardTitle>
          <CardDescription className="">
            <div>
              {t("Auth.Signup.Step-1.Description.action_label")}
              <Link href="/apps/seller/login" className="ml-1 text-slate-950">
                {t("Auth.Signup.Step-1.Description.action_link")}
              </Link>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={onSubmit}>
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <div className="email mb-6">
                  <Input
                    autoComplete="email"
                    placeholder={t("Auth.Signup.Step-1.Placeholder.email")}
                    size="large"
                    {...field}
                    status={fieldState.error ? "error" : ""}
                  />
                </div>
              )}
            />

            <div className="action-section">
              <Button
                size="lg"
                className="md:text-lg font-normal text-base w-full rounded-lg"
                disabled={!isResend}
              >
                {t("Auth.Signup.Step-1.Button")}
                <span className="tabular-nums">
                  {countdown! > 0 && ` (${countdown}s)`}
                </span>
              </Button>
            </div>
          </Form>
          <div className="text-sm/5!  text-gray-600 leading-relaxed mt-4">
            {t("Auth.Privacy.click_login")}{" "}
            <a href="#" className="text-slate-950! font-sans  hover:underline">
              {t("Auth.Privacy.terms")}
            </a>{" "}
            {t("Auth.Privacy.and")}{" "}
            <a href="#" className="text-slate-950! font-sans hover:underline">
              {t("Auth.Privacy.privacy")}
            </a>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function VerifyOTP({ setStep, isResend, start, countdown }: Props) {
  const t = useTranslations();
  const { control, watch, trigger, resetField, getValues } =
    useFormContext<SignupData>();
  const [verifyOtp] = useVerifySignupOtpMutation();
  const email = watch("email");
  const onSubmit = async () => {
    const isValid = await trigger(["otp", "password", "confirmPassword"]);
    if (!isValid) return;
    try {
      const { email, otp } = getValues();
      const res = await verifyOtp({ email, otp }).unwrap();
      if (res.success) {
        setStep("step-3");
      }
    } catch (error: any) {
      toast.error(error?.data?.message);
    }
  };
  const handleBack = () => {
    setStep("step-1");
    resetField("password", { defaultValue: "" });
    resetField("confirmPassword", { defaultValue: "" });
  };
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="md:text-2xl text-lg font-bold">
            {t("Auth.Signup.Step-2.Title")}
          </CardTitle>
          <CardDescription className="mx-2 text-center text-base font-normal!">
            {t("Auth.Signup.Step-2.Description.sent_to")}{" "}
            <span className="font-bold text-slate-950">{email}</span>{" "}
            {t("Auth.Signup.Step-2.Description.sent_email")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={onSubmit}>
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <div className="otp">
                  <div className="otp mb-4 flex justify-center">
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup className="space-x-2">
                        <InputOTPSlot
                          index={0}
                          className="border-l rounded-xl"
                        />
                        <InputOTPSlot
                          index={1}
                          className="border-l rounded-xl"
                        />
                        <InputOTPSlot
                          index={2}
                          className="border-l rounded-xl"
                        />
                        <InputOTPSlot
                          index={3}
                          className="border-l rounded-xl"
                        />
                        <InputOTPSlot
                          index={4}
                          className="border-l rounded-xl"
                        />
                        <InputOTPSlot
                          index={5}
                          className="border-l rounded-xl"
                        />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  {/* Resend Code */}
                  <div className="w-full flex justify-center mb-6 tabular-nums ">
                    <div className="inline-flex items-center gap-1 text-center">
                      <span className="text-sm font-sans text-gray-600">
                        {t("Auth.Signup.Step-2.Description.not_receive")}
                      </span>

                      {isResend ? (
                        <button
                          type="button"
                          onClick={start}
                          className="text-[16px]! text-[#317FFF] cursor-pointer tabular-nums"
                        >
                          {t("Auth.Signup.Button.send")}
                        </button>
                      ) : (
                        <span className="text-[16px]! text-[#317FFF] tabular-nums">
                          {t("Auth.Signup.Button.resend_in")} ({countdown}s)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => {
                return (
                  <div className="password mb-4">
                    <Input.Password
                      {...field}
                      placeholder={t("Auth.Signup.Step-2.Placeholder.password")}
                      size="large"
                      className="h-12"
                      status={fieldState.error ? "error" : ""}
                      name="password"
                      autoComplete="new-password"
                    />
                    {fieldState.error && (
                      <p className="text-red-500">{fieldState.error.message}</p>
                    )}
                  </div>
                );
              }}
            />
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field, fieldState }) => (
                <div className={clsx("password mb-5")}>
                  <Input.Password
                    placeholder={t(
                      "Auth.Signup.Step-2.Placeholder.confirm_password"
                    )}
                    size="large"
                    className="h-12"
                    {...field}
                    status={fieldState.error ? "error" : ""}
                  />
                  {fieldState.error && (
                    <p className="text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            <div className="actions flex gap-5">
              <div className="flex-1">
                <Button
                  size="lg"
                  className="h-12 text-lg w-full rounded-lg"
                  variant="outline"
                  type="button"
                  onClick={handleBack}
                >
                  {t("Auth.Signup.Button.back")}
                </Button>
              </div>
              <div className="flex-1">
                <Button size="lg" className="h-12 text-lg w-full  rounded-lg">
                  {t("Auth.Signup.Button.next")}
                </Button>
              </div>
            </div>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}

function SetupStore() {
  const t = useTranslations();
  const { control, reset, handleSubmit } = useFormContext<SignupData>();
  const [signup] = useSignupMutation();
  const onSubmit = async (data: SignupData) => {
    try {
      const res = await signup(data).unwrap();
      if (res.success) {
        reset();
        toast.success("Store Setup Successfully", {
          description: "24 hours to 72 hours to verify your account",
        });
      }
    } catch (error: any) {
      toast.error("Store Setup Failed", {
        description: error?.data?.message,
      });
    }
  };
  return (
    <>
      <Card className="gap-2">
        <CardHeader>
          <CardTitle className="md:text-2xl text-lg font-bold">
            {t("Auth.Signup.Step-3.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
            <div className="seller_type mb-4">
              <EmptyLabel className="text-lg mb-3">
                {t("Auth.Signup.Step-3.Label.account_type")}
              </EmptyLabel>
              <Controller
                name="seller_type"
                control={control}
                render={({ field }) => (
                  <Radio.Group
                    className="w-fit"
                    vertical
                    options={[
                      {
                        label: t("Auth.Signup.Step-3.Label.individual"),
                        value: "individual",
                      },
                      {
                        label: t("Auth.Signup.Step-3.Label.corporate"),
                        value: "corporate",
                      },
                    ]}
                    {...field}
                  />
                )}
              />
            </div>
            <Controller
              name="store_name.en"
              control={control}
              render={({ field, fieldState }) => (
                <div className="store_name mb-4">
                  <Input
                    placeholder={t("Auth.Signup.Step-3.Placeholder.store_name")}
                    size="large"
                    className="h-12"
                    {...field}
                    status={fieldState.error ? "error" : ""}
                  />
                  {fieldState.error && (
                    <p className="text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />
            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <div className="phone mb-5">
                  <Input
                    placeholder={t("Auth.Signup.Step-3.Placeholder.phone")}
                    size="large"
                    className="h-12"
                    inputMode="numeric"
                    maxLength={11}
                    {...field}
                    status={fieldState.error ? "error" : ""}
                    onKeyDown={(e) => {
                      const allowedKeys = [
                        "Backspace",
                        "Delete",
                        "ArrowLeft",
                        "ArrowRight",
                        "Tab",
                      ];

                      if (
                        !/^[0-9]$/.test(e.key) &&
                        !allowedKeys.includes(e.key)
                      ) {
                        e.preventDefault();
                      }
                    }}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ""); // remove non-numbers
                      field.onChange(value);
                    }}
                  />
                  {fieldState.error && (
                    <p className="text-red-500">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />
            <Button size="lg" className="h-12 text-lg w-full  rounded-lg">
              {t("Auth.Signup.Button.next")}
            </Button>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
