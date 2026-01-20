// admin.roles.ts
export const ADMIN_ROLE_MAP: Record<
  number,
  {
    label: string;
    permissions: string[];
    otpRequired?: boolean;
    isRoot?: boolean;
  }
> = {
  // ===== STAFF =====
  2001: {
    label: "Admin Read Only",
    permissions: ["admin:read"],
  },

  2002: {
    label: "Admin Order Management",
    permissions: ["order:view", "order:manage"],
  },

  2003: {
    label: "Admin Seller Management",
    permissions: ["seller:view", "seller:approve", "seller:suspend"],
    otpRequired: true,
  },

  2004: {
    label: "Admin Product Moderation",
    permissions: ["product:review", "product:block"],
  },

  2005: {
    label: "Admin Category & Brand",
    permissions: ["category:*", "brand:*"],
  },

  2006: {
    label: "Admin Customer Support",
    permissions: ["ticket:*", "chat:admin"],
  },

  // ===== FINANCE / RISK =====
  3001: {
    label: "Finance View",
    permissions: ["finance:view"],
    otpRequired: true,
  },

  3002: {
    label: "Finance Full",
    permissions: ["finance:*"],
    otpRequired: true,
  },

  3003: {
    label: "Risk & Fraud",
    permissions: ["risk:*", "fraud:*"],
    otpRequired: true,
  },

  // ===== PLATFORM =====
  4001: {
    label: "Promotion Management",
    permissions: ["promo:*"],
  },

  4002: {
    label: "CMS & Banner",
    permissions: ["cms:*", "banner:*"],
  },

  4003: {
    label: "Admin API Management",
    permissions: ["admin_api:*"],
    otpRequired: true,
  },

  // ===== HIGH LEVEL =====
  8001: {
    label: "Admin Full Access",
    permissions: ["*"],
    otpRequired: true,
  },

  9001: {
    label: "Super Admin Root",
    permissions: ["*"],
    otpRequired: true,
    isRoot: true,
  },
} as const;
