import {
  ChartNoAxesColumn,
  GraduationCap,
  Megaphone,
  MessageCircleQuestion,
  ShoppingBag,
  Store,
  TrendingUp,
  User,
  UserStar,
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
        },
        {
          title: t("Sidebar.child_label.products.add"),
          url: "/apps/product/add",
          isActive: isActivePath(["/apps/product/add"]),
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
        },
        {
          title: t("Sidebar.child_label.orders.return"),
          url: "/apps/order/return",
          isActive: isActivePath(["/apps/order/return"]),
        },
        {
          title: t("Sidebar.child_label.orders.review"),
          url: "/apps/review",
          isActive: isActivePath(["/apps/review"]),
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
        },
        {
          title: t("Sidebar.child_label.marketing.coupon"),
          url: "/apps/marketing/coupon",
          isActive: isActivePath(["/apps/marketing/coupon"]),
        },
        {
          title: t("Sidebar.child_label.marketing.flash_sale"),
          url: "/apps/marketing/flash_sale",
          isActive: isActivePath(["/apps/marketing/flash_sale"]),
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.data"),
      url: "/apps/data",
      icon: ChartNoAxesColumn,
      items: [
        {
          title: t("Sidebar.child_label.data.business_advisor"),
          url: "/apps/data/business-advisor",
          isActive: isActivePath(["/apps/data/business-advisor"]),
        },

        {
          title: t("Sidebar.child_label.data.account_health"),
          url: "/apps/data/account-health",
          isActive: isActivePath(["/apps/data/account-health"]),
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
        },
      ],
    },
    {
      title: t("Sidebar.parent_label.finance"),
      url: "/apps/finance",
      icon: TrendingUp,
      items: [
        {
          title: t("Sidebar.child_label.finance.my_income"),
          url: "/apps/finance/my-income",
          isActive: isActivePath(["/apps/finance/my-income"]),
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
        },
        {
          title: t("Sidebar.child_label.setting.chat_us"),
          url: "/apps/setting/chat-us",
          isActive: isActivePath(["/apps/setting/chat-us"]),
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
        },
        {
          title: t("Sidebar.child_label.my_account.user_management"),
          url: "/apps/setting",
          isActive: isActivePath(["/apps/setting/usermanagement"]),
        },
        {
          title: t("Sidebar.child_label.my_account.account_settings"),
          url: "/apps/setting/account",
          isActive: isActivePath(["/apps/setting/account"]),
        },
        {
          title: t("Sidebar.child_label.my_account.chat_settings"),
          url: "/apps/setting/seller",
          isActive: isActivePath(["/apps/setting/seller"]),
        },
      ],
    },
  ];
};
