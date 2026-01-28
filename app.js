import express from "express";
import userRoutes from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();
app.use(express.json());

app.use("/", userRoutes);
app.use("/", todoRoutes);

export default app;