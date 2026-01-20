import { Product } from "@/models/product.model";
import { Request, Response } from "express";
import { Seller } from "@/models/seller.model";
async function Create(req: Request, res: Response) {}
async function GetAll(req: Request, res: Response) {
  try {
    const seller = await Seller.findOne();
    const products = await Product.find({ seller: seller?._id });
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}

export { Create, GetAll };
