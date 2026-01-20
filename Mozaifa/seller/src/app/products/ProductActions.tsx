import { Product } from "./types";

export default function ProductActions(product: Product) {
  return [
    { key: "edit", label: "Edit" },
    { key: "duplicate", label: "Duplicate" },
    {
      key: "toggle",
      label: product.status === "active" ? "Disable" : "Enable",
    },
    { key: "delete", label: "Delete", danger: true },
  ];
}
