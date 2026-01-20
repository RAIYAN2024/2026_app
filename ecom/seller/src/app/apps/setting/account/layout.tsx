import { getLocale } from "next-intl/server";

export const generateMetadata = async () => {
  const t = await getLocale();

  return {
    title: t === "bn-BD" ? "অ্যাকাউন্ট সেটিংস" : "Account Setting",
  };
};
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
