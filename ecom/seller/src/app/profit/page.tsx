"use client";

import React, { useState } from "react";

interface ProfitInputsRaw {
  sellingPrice: string;
  discountRate: string;
  commissionRate: string;
  packagingCost: string;
  cookCost: string;
}

interface ProfitResults {
  priceAfterDiscount: number;
  commissionAmount: number;
  totalCost: number;
  profit: number;
  profitMargin: number;
}

// safely parse number
const parseNumber = (value: string, defaultValue = 0) =>
  value === "" ? defaultValue : parseFloat(value);

const calculateProfit = (inputs: ProfitInputsRaw): ProfitResults => {
  const sellingPrice = parseNumber(inputs.sellingPrice);
  const discountRate = parseNumber(inputs.discountRate, 0);
  const commissionRate = parseNumber(inputs.commissionRate, 0);
  const packagingCost = parseNumber(inputs.packagingCost, 0);
  const cookCost = parseNumber(inputs.cookCost, 0);
  const totalDiscount = discountRate + commissionRate;
  const priceAfterDiscount = sellingPrice * (1 - totalDiscount / 100);
  const commissionAmount = priceAfterDiscount * (totalDiscount / 100);
  const totalCost = packagingCost + cookCost;
  const profit = priceAfterDiscount - totalCost;
  const profitMargin = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;

  return {
    priceAfterDiscount,
    commissionAmount,
    totalCost,
    profit,
    profitMargin,
  };
};

export const ProfitCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<ProfitInputsRaw>({
    sellingPrice: "",
    discountRate: "",
    commissionRate: "",
    packagingCost: "",
    cookCost: "",
  });

  const results = calculateProfit(inputs);

  const handleChange = (field: keyof ProfitInputsRaw, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-center">Profit Calculator</h2>

      <div className="flex flex-col gap-3">
        <input
          type="number"
          placeholder="Selling Price"
          value={inputs.sellingPrice}
          onChange={(e) => handleChange("sellingPrice", e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Discount %"
          value={inputs.discountRate}
          onChange={(e) => handleChange("discountRate", e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Commission %"
          value={inputs.commissionRate}
          onChange={(e) => handleChange("commissionRate", e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Packaging Cost"
          value={inputs.packagingCost}
          onChange={(e) => handleChange("packagingCost", e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Cooking Cost"
          value={inputs.cookCost}
          onChange={(e) => handleChange("cookCost", e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      <div className="border-t pt-3 space-y-1">
        <p>
          <strong>Price after Discount:</strong>{" "}
          {results.priceAfterDiscount.toFixed(2)}
        </p>
        <p>
          <strong>Commission Amount:</strong>{" "}
          {results.commissionAmount.toFixed(2)}
        </p>
        <p>
          <strong>Total Cost:</strong> {results.totalCost.toFixed(2)}
        </p>
        <p className="font-bold">
          <strong>Profit:</strong> {results.profit.toFixed(2)}
        </p>
        <p>
          <strong>Profit Margin:</strong> {results.profitMargin.toFixed(2)}%
        </p>
      </div>
    </div>
  );
};

export default ProfitCalculator;
