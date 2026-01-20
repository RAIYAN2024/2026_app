"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { antdTheme } from "@/themes/antd-theme";
export function RootProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AntdRegistry>
        <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
      </AntdRegistry>
    </>
  );
}
