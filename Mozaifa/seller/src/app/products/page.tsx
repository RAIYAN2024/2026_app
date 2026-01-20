"use client";

import { Input, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import ProductTable from "./ProductTable";
import ProductCardList from "./ProductCardList";
import { Product } from "./types";
import { useEffect, useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Mini Electric Massage Gun Portable Deep Tissue Massage Gun - Pain Relief USB Rechargeable Mini Massage Gun Message Gun Electric Message Gun Body Massager",
    sku: "IP15PRO",
    price: 575,
    stock: 12,
    status: "active",
    image:
      "https://img.drz.lazcdn.com/static/bd/p/b21baaab318538a704af49dddbb030de.jpg_400x400q80.jpg_.avif",
  },
  {
    id: "2",
    name: "Digital Watch Waterproof 30M Fashion Women's Watch for Men's Sports Waterproof Simple Silicone Electronic Watch for Women By Alpha 3",
    sku: "S24",
    price: 199,
    stock: 0,
    status: "disabled",
    image:
      "https://img.drz.lazcdn.com/static/bd/p/ba6d65c788857d6bbd1823b873184cde.jpg_200x200q80.jpg_.avif",
  },

  {
    id: "3",
    name: "Vintage T9 trimmer Electric Professional Hair Clipper Hair Cutting Machine Trimmer for Men",
    sku: "D24",
    price: 278,
    stock: 10,
    status: "active",
    image:
      "https://img.drz.lazcdn.com/static/bd/p/8ff6aec0c82fbabb27840da84d5d6b1a.jpg_400x400q80.jpg_.avif",
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    const api = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    };
    api();
  }, []);
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="md:mx-4 p-2">
          {/* Top Bar */}
          <div className="flex gap-2 mb-4">
            <Input.Search placeholder="Search product or SKU" allowClear />
            <Button type="primary" icon={<PlusOutlined />}>
              Add Product
            </Button>
          </div>
          <div className="hidden md:block">
            <ProductTable products={products} />
          </div>
          <div className="md:hidden">
            <ProductCardList products={products} />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
