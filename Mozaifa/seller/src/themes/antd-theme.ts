import type { ThemeConfig } from "antd";
export const AntdTheme: ThemeConfig = {
  components: {
    Input: {
      activeBorderColor: "#ddd",
      activeShadow: "none",
      hoverBorderColor: "#ddd",
      colorTextPlaceholder: "#858b9c",
      borderRadius: 8,
      borderRadiusLG: 8,
    },
    Radio: {
      colorPrimary: "#000",
      radioSize: 18,
      // size: 20,
      fontSize: 16,
      lineHeight: 1.5,
      fontFamily: "sans-serif",
      linkFocusDecoration: "none",
      linkHoverDecoration: "none",
    },
  },
};
