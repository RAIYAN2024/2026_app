"use client";
import { ReduxProvider } from "./redux";
import { AntdRegistry } from "@ant-design/nextjs-registry";
export function RootProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ReduxProvider>
        <AntdRegistry>{children}</AntdRegistry>
      </ReduxProvider>
    </>
  );
}
