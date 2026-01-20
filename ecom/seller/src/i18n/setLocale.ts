"use server";
import { cookies } from "next/headers";
export const SetLocale = async (locale: string) => {
  const cookieStore = await cookies();
  cookieStore.set("seller_locale", locale);
};
