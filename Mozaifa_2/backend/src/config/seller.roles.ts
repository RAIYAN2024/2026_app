// seller.roles.ts
export const SELLER_ROLE_MAP: Record<
  number,
  {
    label: string;
    permissions: string[];
    otpRequired?: boolean;
    deny?: string[];
  }
> = {
  4: {
    label: "Seller Full Access",
    permissions: ["*"],
    otpRequired: true,
  },

  6: {
    label: "Seller Catalog Access",
    permissions: ["product:create", "product:update"],
  },

  7: {
    label: "Seller Order Access",
    permissions: ["order:view", "order:update"],
  },

  9: {
    label: "Seller API Access",
    permissions: ["api:*"],
    otpRequired: true,
  },

  14: {
    label: "Seller API Product Access",
    permissions: ["api:product"],
  },

  15: {
    label: "Seller API Order Access",
    permissions: ["api:order"],
  },

  16: {
    label: "Seller Stock Update",
    permissions: ["stock:update"],
  },

  1223: {
    label: "Seller Brand User",
    permissions: ["brand:manage"],
  },

  1224: {
    label: "Seller Decorate Shop",
    permissions: ["shop:decorate"],
  },

  1229: {
    label: "Seller Read Only",
    permissions: ["read:*"],
  },

  1234: {
    label: "Seller Junior Chat Agent",
    permissions: ["chat:reply"],
  },

  1247: {
    label: "Seller Product Access",
    permissions: ["product:view"],
  },

  1248: {
    label: "Seller DG & SOF Access",
    permissions: ["dg:*", "sof:*"],
  },

  12001: {
    label: "Seller Tool Full Access",
    permissions: ["tool:*"],
  },

  12002: {
    label: "Seller Chat & Review Access",
    permissions: ["chat:*", "review:*"],
  },

  14001: {
    label: "Seller Stock, Order & Chat",
    permissions: ["stock:*", "order:*", "chat:*"],
  },

  16001: {
    label: "Seller Catalog & Chat",
    permissions: ["product:*", "chat:*"],
  },

  18001: {
    label: "Seller Order & Chat",
    permissions: ["order:*", "chat:*"],
  },

  18002: {
    label: "Seller Full (Except Finance/Promo/Profile)",
    permissions: ["*"],
    deny: ["finance:*", "promo:*", "profile:*"],
  },

  144001: {
    label: "Choice Sub Account",
    permissions: ["choice:*"],
  },
} as const;
