"use client";
import { AntdTheme } from "@/themes/antd-theme";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { ReduxProvider } from "./redux";
export const RootProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReduxProvider>
      <AntdRegistry>
        <ConfigProvider theme={AntdTheme}>{children}</ConfigProvider>
      </AntdRegistry>
    </ReduxProvider>
  );
};
