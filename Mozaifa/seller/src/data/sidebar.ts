import {
  ChartNoAxesColumnIncreasing,
  GraduationCap,
  Megaphone,
  MessageCircleQuestion,
  ShoppingBag,
  Store,
  User,
  UserStar,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
export const SidebarData = (
  pathname: string,
  t: ReturnType<typeof useTranslations>
) => {
  const isActivePath = (paths: string[]) =>
    paths.some((path) => pathname.startsWith(path));
  return [
    {
      title: t("Sidebar.parent_label.products"),
      url: "/apps/product",
      icon: ShoppingBag,
      items: [
        {
          title: t("Sidebar.child_label.products.manage"),
          url: "/apps/product/manage",
          isActive: isActivePath(["/apps/product/manage"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.products.add"),
          url: "/apps/product/publish",
          isActive: isActivePath(["/apps/product/publish"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.orders"),
      url: "/apps/order",
      icon: UserStar,
      items: [
        {
          title: t("Sidebar.child_label.orders.order"),
          url: "/apps/order",
          isActive: isActivePath(["/apps/order"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.orders.return"),
          url: "/apps/order/return",
          isActive: isActivePath(["/apps/order/return"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.orders.review"),
          url: "/apps/review",
          isActive: isActivePath(["/apps/review"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.marketing"),
      url: "/apps/marketing",
      icon: Megaphone,
      items: [
        {
          title: t("Sidebar.child_label.marketing.campaign"),
          url: "/apps/marketing/campain",
          isActive: isActivePath(["/apps/marketing/campain"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.marketing.coupon"),
          url: "/apps/marketing/coupon",
          isActive: isActivePath(["/apps/marketing/coupon"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.marketing.flash_sale"),
          url: "/apps/marketing/flash_sale",
          isActive: isActivePath(["/apps/marketing/flash_sale"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.data"),
      url: "/apps/data",
      icon: ChartNoAxesColumnIncreasing,
      items: [
        {
          title: t("Sidebar.child_label.data.business_advisor"),
          url: "/apps/data/business-advisor",
          isActive: isActivePath(["/apps/data/business-advisor"]),
          external: false,
        },

        {
          title: t("Sidebar.child_label.data.account_health"),
          url: "/apps/data/account-health",
          isActive: isActivePath(["/apps/data/account-health"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.learn"),
      url: "/apps/learn",
      icon: GraduationCap,
      items: [
        {
          title: t("Sidebar.child_label.learn.university"),
          url: "/apps/learn/university",
          isActive: isActivePath(["/apps/learn/university"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.store"),
      url: "/apps/settings",
      icon: Store,
      items: [
        {
          title: t("Sidebar.child_label.store.setting"),
          url: "/apps/settings/store",
          isActive: isActivePath(["/apps/settings/store"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.finance"),
      url: "/apps/finance",
      icon: Wallet,
      items: [
        {
          title: t("Sidebar.child_label.finance.my_income"),
          url: "/apps/finance/my-income",
          isActive: isActivePath(["/apps/finance/my-income"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.setting"),
      url: "/apps/setting/help",
      icon: MessageCircleQuestion,

      items: [
        {
          title: t("Sidebar.child_label.setting.help_center"),
          url: "/apps/setting/help-center",
          isActive: isActivePath(["/apps/setting/help-center"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.setting.chat_us"),
          url: "/apps/setting/chat-us",
          isActive: isActivePath(["/apps/setting/chat-us"]),
          external: false,
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.my_account"),
      url: "/apps/setting",
      icon: User,

      items: [
        {
          title: t("Sidebar.child_label.my_account.settings"),
          url: "/apps/setting/index",
          isActive: isActivePath(["/apps/setting/index"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.my_account.user_management"),
          url: "/apps/setting/member/create",
          isActive: isActivePath(["/apps/setting/member/create"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.my_account.account_settings"),
          url: "/apps/setting/account",
          isActive: isActivePath(["/apps/setting/account"]),
          external: false,
        },
        {
          title: t("Sidebar.child_label.my_account.chat_settings"),
          url: "/apps/setting/seller",
          isActive: isActivePath(["/apps/setting/seller"]),
          external: false,
        },
      ],
    },
  ];
};
