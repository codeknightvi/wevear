import { Request, Response } from "express";
import { productState } from "@/server/state/productState";

const getProducts = async (_req: Request, res: Response) => {
  try {
    const data = productState.all();
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("error getProducts", error);
    return res.status(500).json({
      success: false,
      message: "internal_error",
    });
  }
};

export default getProducts;
