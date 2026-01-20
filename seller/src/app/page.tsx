"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import { Input } from "antd";
import { Eye, EyeClosed } from "lucide-react";
import Features from "@/components/section/features";

export default function Home() {
  const [data, setData] = React.useState({});
  const [password, setPassword] = React.useState("");
  React.useEffect(() => {
    const api = async () => {
      const res = await fetch("/api/v1/seller/account");
      const data = await res.json();
      setData(data);
    };
    api();
  }, []);
  return (
    <main>
      <div className="container mx-auto mt-20 p-2">
        <p>{password}</p>
        <Input.Password
          size="large"
          iconRender={(visible) =>
            visible ? (
              <Eye size={20} color="#595959" />
            ) : (
              <EyeClosed size={20} color="#595959" />
            )
          }
        />
      </div>
    </main>
  );
}
