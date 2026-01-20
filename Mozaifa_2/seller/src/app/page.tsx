"use client";
import { useLoginMutation } from "@/store/api/authApi";
import Link from "next/link";
import React from "react";
export default function App() {
  const [account, setAccount] = React.useState({
    identifier: "",
    password: "",
  });
  const handleChanage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAccount({
      ...account,
      [e.target.name]: e.target.value,
    });
  };

  const [login] = useLoginMutation();
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await login(account).unwrap();
      if (res.success) {
      }
    } catch (error: any) {
      console.log(error);
    } finally {
    }
  };
  return (
    <>
      <div className="container mx-auto mt-20 p-2">
        <form
          className="flex flex-col justify-center items-center gap-3 w-96 "
          onSubmit={handleLogin}
        >
          <input
            type="text"
            placeholder="Email"
            name="identifier"
            className="border rounded-md p-2"
            onChange={handleChanage}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            className="border rounded-md p-2"
            onChange={handleChanage}
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-md cursor-pointer"
          >
            Login
          </button>
        </form>

        <Link href={"/apps/home/new"}>Home</Link>
      </div>
    </>
  );
}
