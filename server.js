import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Config/dabaBaseConnection.js";
import auth from "./Routes/auth.js";
import tradeRoutes from "./Routes/tradeRoutes.js";
import strategyRoutes from "./Routes/strategyRoutes.js";
import UserRoutes from "./Routes/UserRoutes.js";

const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});
// routes
app.use("/api/user", UserRoutes);
app.use("/api/auth", auth);
app.use("/api/trades", tradeRoutes);
app.use("/api/strategies", strategyRoutes);

connectDB().then(() => {
  app.listen(port, () => {
    console.log(
      `App is running in ${process.env.NODE_ENV} mode on port ${port}`
    );
  });
});
