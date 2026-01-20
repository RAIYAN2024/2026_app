"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function Client2({ load }: { load: boolean }) {
  if (load) return null;
  return (
    <div className="md:mt-25 mt-10">
      <Card className="mb-5">
        <CardHeader className="px-4">
          <CardTitle className="text-xl font-bold font-sans">
            My Order
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4">
          <div className="flex flex-row gap-1">
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Pending</p>
              <p>10</p>
            </div>
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">To Ship</p>
              <p>10</p>
            </div>
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Shipped</p>
              <p>10</p>
            </div>
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Returned</p>
              <p>10</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-5">
        <CardHeader className="px-4">
          <CardTitle className="text-xl font-bold font-sans">Product</CardTitle>
        </CardHeader>
        <CardContent className="px-4">
          <div className="flex flex-row gap-1">
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Pending</p>
              <p>10</p>
            </div>
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Online</p>
              <p>10</p>
            </div>
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Out of Stock</p>
              <p>10</p>
            </div>
            <div className="flex-1">
              <p className="text-sm flex-wrap font-sans">Rejected</p>
              <p>10</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
