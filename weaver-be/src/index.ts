import express, { Application } from "express";
import dotenv from "dotenv";
import cors from "cors";
import logger from "@/server/middleware/reqLogger";
import productRouter from "@/server/routes/product.route";

dotenv.config();
const app: Application = express();
const PORT = process.env.PORT || 3000;

// app.use(cors());
app.use(express.json());

// ---- เพิ่มตรงนี้ ----
app.use("/products", productRouter);
// ----------------------

app.get("/", (req, res) => res.send("Hello World!"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
