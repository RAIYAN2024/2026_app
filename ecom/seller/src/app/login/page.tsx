// "use client";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent } from "@/components/ui/tabs";
// import { Form, Input } from "antd";
// import React, { useEffect, useState } from "react";
// import { loginSchema, LoginData } from "@/validations/login";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Controller, useForm } from "react-hook-form";
// import Link from "next/link";
// import AuthHeader from "@/components/header/auth";
// import { useTranslations } from "next-intl";
// import { useLoginMutation } from "@/store/api/Auth";
// import { useRouter, useSearchParams } from "next/navigation";
// import Features from "@/components/section/auth";

// export default function Login() {
//   const t = useTranslations();
//   const [activeTab, setActiveTab] = React.useState("login");
//   const [error, setError] = useState("");
//   const searchParams = useSearchParams();
//   const redirectUrl = searchParams.get("redirect_url") || "/apps/home/new";
//   const {
//     control,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<LoginData>({
//     shouldFocusError: false,
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       identifier: "",
//       password: "",
//     },
//   });
//   const [onLogin] = useLoginMutation();
//   const router = useRouter();
//   const onSubmit = async (data: LoginData) => {
//     try {
//       const res = await onLogin(data).unwrap();
//       if (res.success) {
//         reset();
//         setError("");
//         setTimeout(() => {
//           router.push(redirectUrl);
//         }, 1500);
//       }
//     } catch (error: any) {
//       setError(error?.data?.code || "Failed to login");
//     }
//   };
//   return (
//     <>
//       <div className="container mx-auto">
//         <main className="flex  md:flex-row flex-col justify-between mt-48 gap-48">
//           <section>
//             <h1 className="text-[85px] font-extrabold">
//               GROW YOUR BUSINESS WITH US!
//             </h1>
//             <p>
//               Join our community of sellers and start selling your products
//               today!
//             </p>
//           </section>
//           <section className="max-w-120 w-full">
//             <Tabs value={activeTab} onValueChange={setActiveTab}>
//               <TabsContent value="login">
//                 <Card className="gap-4">
//                   <CardHeader>
//                     <CardTitle className="font-sans font-bold sm:text-2xl text-base">
//                       {t("Auth.Login.Title")}
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <form onSubmit={handleSubmit(onSubmit)}>
//                       <div className="input-section space-y-4 mb-8">
//                         <Controller
//                           name="identifier"
//                           control={control}
//                           render={({ field }) => (
//                             <div>
//                               <Input
//                                 status={errors.identifier ? "error" : undefined}
//                                 {...field}
//                                 placeholder={t(
//                                   "Auth.Login.Placeholder.username"
//                                 )}
//                                 size="large"
//                               />
//                               {(errors.identifier?.message || error) && (
//                                 <span className="text-red-500 block mt-1">
//                                   {errors.identifier
//                                     ? t(
//                                         `Validations.Login.${errors.identifier?.message}`
//                                       )
//                                     : t(`Error.${error}`)}
//                                 </span>
//                               )}
//                             </div>
//                           )}
//                         />

//                         <Controller
//                           name="password"
//                           control={control}
//                           render={({ field }) => (
//                             <div>
//                               <Input.Password
//                                 status={errors.password ? "error" : undefined}
//                                 {...field}
//                                 type="password"
//                                 placeholder={t(
//                                   "Auth.Login.Placeholder.password"
//                                 )}
//                                 size="large"
//                               />
//                               {errors.password && (
//                                 <span className="text-red-500 block mt-1">
//                                   {t(
//                                     `Validations.Login.${errors.password.message}`
//                                   )}
//                                 </span>
//                               )}
//                             </div>
//                           )}
//                         />
//                       </div>

//                       <div className="action-section flex flex-col gap-8">
//                         <Button
//                           className="w-full sm:text-lg text-base"
//                           type="submit"
//                           size="lg"
//                         >
//                           {t("Auth.Login.Button")}
//                         </Button>
//                         <div className="text-sm/5!  text-gray-600 leading-relaxed ">
//                           {t("Auth.Privacy.click_login")}{" "}
//                           <a
//                             href="#"
//                             className="text-slate-950! font-sans  hover:underline"
//                           >
//                             {t("Auth.Privacy.terms")}
//                           </a>{" "}
//                           {t("Auth.Privacy.and")}{" "}
//                           <a
//                             href="#"
//                             className="text-slate-950! font-sans hover:underline"
//                           >
//                             {t("Auth.Privacy.privacy")}
//                           </a>
//                         </div>

//                         <div className="flex flex-col gap-3">
//                           <p className="text-center font-sans">
//                             {t("Auth.Login.info.reset_password")}
//                           </p>
//                           <p className="text-sm text-gray-600 text-center font-sans">
//                             {t("Auth.Login.info.no_account")}{" "}
//                             <Link href="/apps/seller/signup">
//                               {t("Auth.Login.info.create")}
//                             </Link>
//                           </p>
//                         </div>
//                       </div>
//                     </form>
//                   </CardContent>
//                 </Card>
//               </TabsContent>
//             </Tabs>
//           </section>
//         </main>
//       </div>
//     </>
//   );
// }
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log({ email, password, rememberMe });
  };

  return (
    <div className="flex h-full items-center justify-center p-6 sm:p-8 lg:p-12">
      <div className="w-full max-w-md animate-slide-in-right">
        {/* Header */}
        <div className="mb-8 text-center lg:text-left">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Welcome back
          </h2>
          <p className="mt-2 text-muted-foreground">
            Enter your credentials to access your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-foreground"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-12"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-foreground"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-12 pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              /> */}
              <label
                htmlFor="remember"
                className="text-sm text-muted-foreground cursor-pointer"
              >
                Remember me
              </label>
            </div>
            <a
              href="#"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <Button type="submit" size="lg" className="w-full group">
            Sign In
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </form>

        {/* Divider */}
        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-sm text-muted-foreground">
            or continue with
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="w-full">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </Button>
          <Button variant="outline" className="w-full">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.374 0 12c0 5.302 3.438 9.8 8.207 11.387.6.11.793-.261.793-.58 0-.287-.01-1.049-.015-2.06-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.305.763-1.605-2.665-.305-5.467-1.334-5.467-5.93 0-1.31.468-2.382 1.236-3.222-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.3 1.23A11.5 11.5 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.29-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.234 1.912 1.234 3.222 0 4.61-2.807 5.622-5.48 5.92.43.372.824 1.102.824 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.192.696.8.578C20.566 21.795 24 17.3 24 12c0-6.626-5.374-12-12-12z" />
            </svg>
            GitHub
          </Button>
        </div>

        {/* Sign Up Link */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <a
            href="#"
            className="font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
