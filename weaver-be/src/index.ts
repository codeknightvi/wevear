import express, { Application } from "express";
import dotenv from "dotenv";
import cors from "cors";
// import logger from "@/server/middleware/reqLogger";
import productRouter from "@/server/routes/product.route";

dotenv.config();
const app: Application = express();
const PORT = process.env.PORT || 3000;
const corsOptions = {
  origin: "http://localhost:5173", // This should match your frontend's exact origin
  methods: ["GET", "POST", "PUT", "DELETE"], // Specify allowed HTTP methods
  credentials: true, // Allow cookies or authorization headers
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/products", productRouter);
// ----------------------

app.get("/", (_req, res) => res.send("Hello World!"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
