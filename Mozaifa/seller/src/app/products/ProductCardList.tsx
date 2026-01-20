// "use client";

// import { Card, Image, Badge, Dropdown, Button } from "antd";
// import { MoreOutlined } from "@ant-design/icons";
// import { Product } from "./types";
// import ProductActions from "./ProductActions";

// export default function ProductCardList({ products }: { products: Product[] }) {
//   return (
//     <div className="space-y-3">
//       {products.map((p) => (
//         <Card key={p.id} className="mb-5!">
//           <div className="flex gap-3">
//             <Image src={p.image} width={64} />
//             <div className="flex-1">
//               <div className="font-medium">{p.name}</div>
//               <div className="text-sm text-gray-500">SKU: {p.sku}</div>
//               <div className="text-sm">
//                 ৳{p.price.toLocaleString()} | Stock: {p.stock}
//               </div>
//               <Badge
//                 status={
//                   p.status === "active"
//                     ? "success"
//                     : p.status === "pending"
//                     ? "warning"
//                     : "error"
//                 }
//                 text={p.status}
//               />
//             </div>

//             <Dropdown menu={{ items: ProductActions(p) }}>
//               <Button icon={<MoreOutlined />} />
//             </Dropdown>
//           </div>
//         </Card>
//       ))}
//     </div>
//   );
// }

"use client";

import { Card, Image, Badge, Dropdown, Button } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import { Product } from "./types";
import ProductActions from "./ProductActions";

export default function ProductCardList({ products }: { products: Product[] }) {
  return (
    <div className="space-y-3">
      {products.map((p) => (
        <Card key={p.id} className="mb-3!">
          <div className="flex gap-0 items-start">
            {/* 🔒 Fixed image box */}
            <div className="w-20 h-20 shrink-0">
              <Image
                src={p.image}
                width={48}
                height={48}
                // preview={false}
                className="object-cover rounded"
                alt={p.name}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Title clamp */}
              <div className="font-medium text-sm leading-tight line-clamp-2">
                {p.name}
              </div>

              <div className="text-xs text-gray-500 mt-1">SKU: {p.sku}</div>

              <div className="text-xs mt-1">
                ৳{p.price.toLocaleString()} • Stock: {p.stock}
              </div>

              <Badge
                className="mt-1"
                status={
                  p.status === "active"
                    ? "success"
                    : p.status === "pending"
                    ? "warning"
                    : "error"
                }
                text={p.status}
              />
            </div>

            {/* Actions */}
            <Dropdown menu={{ items: ProductActions(p) }} trigger={["click"]}>
              <Button type="text" size="small" icon={<MoreOutlined />} />
            </Dropdown>
          </div>
        </Card>
      ))}
    </div>
  );
}
