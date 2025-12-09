import express, { Application, NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import logger from "./server/middleware/reqLogger";
const bodyParser = require("body-parser");
// const checkUserAuthPage = require("./middleware/authPage");
// const bodyParser = require("body-parser");

dotenv.config();
const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(logger);
app.use(express.json());
app.use(bodyParser.json());
// app.use(express.static("./server/public"));
// app.use(checkUserAuthPage, require("./routes/rootRoutes"));

app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin,X-Requested-With,Authorization,TokenAuth,Content-Type,Accept,x-access-token,x-refresh-token,_id"
  );
  res.header("Access-Control-Expose-Headers", "x-access-token,x-refresh-token");
  next();
});

// app.use("/register", require("./routes/registerRoutes"));
// app.use("/login", require("./routes/loginRoutes"));
// app.use("/upload", require("./routes/uploadRoutes"));
// app.use("/user", require("./routes/userRoutes"));
// app.use("/coach", require("./routes/coachRoutes"));
// app.use("/schedule", require("./routes/scheduleRoutes"));
// app.use("/coaches", require("./routes/coachesRoutes"));
// app.use("/comment", require("./routes/commentRoutes"));

// app.all("*", (_req: Request, res: Response) => {
//   res.json({ message: "some err occurs" });
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
