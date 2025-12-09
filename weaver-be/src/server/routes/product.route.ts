import Express from "express";
import getProducts from "../controllers/get_product";
const router = Express.Router();

router.route("/").get(getProducts);

module.exports = router;
