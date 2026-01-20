// "use client";

// import { Table, Image, Badge, Dropdown, Button } from "antd";
// import { MoreOutlined } from "@ant-design/icons";
// import type { ColumnsType } from "antd/es/table";
// import { Product } from "./types";
// import ProductActions from "./ProductActions";

// export default function ProductTable({ products }: { products: Product[] }) {
//   const columns: ColumnsType<Product> = [
//     {
//       title: "Image",
//       dataIndex: "image",
//       render: (src) => <Image src={src} width={48} alt="product image" />,
//     },
//     {
//       title: "Product Name",
//       dataIndex: "name",
//     },
//     {
//       title: "SKU",
//       dataIndex: "sku",
//     },
//     {
//       title: "Price",
//       dataIndex: "price",
//       render: (p) => `৳${p.toLocaleString()}`,
//     },
//     {
//       title: "Stock",
//       dataIndex: "stock",
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       render: (status) => (
//         <Badge
//           status={
//             status === "active"
//               ? "success"
//               : status === "pending"
//               ? "warning"
//               : "error"
//           }
//           text={status}
//         />
//       ),
//     },
//     {
//       title: "",
//       render: (_, record) => (
//         <Dropdown menu={{ items: ProductActions(record) }}>
//           <Button icon={<MoreOutlined />} />
//         </Dropdown>
//       ),
//     },
//   ];

//   return (
//     <Table
//       rowKey="id"
//       columns={columns}
//       dataSource={products}
//       pagination={{
//         pageSize: 10,
//         showSizeChanger: true,
//         showQuickJumper: true,
//       }}
//     />
//   );
// }

"use client";

import { Table, Image, Badge, Dropdown, Button } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Product } from "./types";
import ProductActions from "./ProductActions";

export default function ProductTable({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page") || 1);

  const columns: ColumnsType<Product> = [
    {
      title: "Image",
      dataIndex: "image",
      render: (src) => (
        <Image src={src} width={48} alt="product image" preview={false} />
      ),
    },
    {
      title: "Product Name",
      dataIndex: "name",
    },
    {
      title: "SKU",
      dataIndex: "sku",
    },
    {
      title: "Price",
      dataIndex: "price",
      render: (p) => `৳${p.toLocaleString()}`,
    },
    {
      title: "Stock",
      dataIndex: "stock",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => (
        <Badge
          status={
            status === "active"
              ? "success"
              : status === "pending"
              ? "warning"
              : "error"
          }
          text={status}
        />
      ),
    },
    {
      title: "",
      render: (_, record) => (
        <Dropdown menu={{ items: ProductActions(record) }} trigger={["click"]}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={products}
      pagination={{
        current: currentPage,
        pageSize: 10,
        showSizeChanger: false,
        itemRender: (page, type, element) => {
          if (type === "page") {
            return (
              <Link href={`?page=${page}`} aria-label={`Page ${page}`}>
                {page}
              </Link>
            );
          }

          if (type === "prev") {
            return (
              <Link href={`?page=${page}`} rel="prev">
                Prev
              </Link>
            );
          }

          if (type === "next") {
            return (
              <Link href={`?page=${page}`} rel="next">
                Next
              </Link>
            );
          }

          return element;
        },
      }}
    />
  );
}
