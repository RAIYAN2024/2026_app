import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mozaifa Seller Hub | Login & Signup",
  description: "Login or signup to access your seller dashboard",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
