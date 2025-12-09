import { Request, Response } from "express";
import { productState } from "../state/productState";

const createProduct = async (req: Request, res: Response) => {
  try {
    const { title, slug, price, condition, description, category, brand } =
      req.body || {};

    if (!title || !slug || price == null || !condition) {
      return res.status(400).json({
        success: false,
        message: "missing_required_fields",
      });
    }

    const created = productState.insert({
      title,
      slug,
      price: Number(price),
      condition,
      description,
      category,
      brand,
    });

    return res.status(201).json({
      success: true,
      data: created,
    });
  } catch (error) {
    console.error("error createProduct", error);
    return res.status(500).json({
      success: false,
      message: "internal_error",
    });
  }
};

export default createProduct;
