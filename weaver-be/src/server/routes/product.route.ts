import Express from "express";
import getProducts from "@/server/controllers/get_product";
import createProduct from "@/server/controllers/create_product";

const router = Express.Router();

router.route("/").get(getProducts).post(createProduct);

export default router;
