export type ProductStatus = "active" | "pending" | "disabled";

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  status: ProductStatus;
  image: string;
}
