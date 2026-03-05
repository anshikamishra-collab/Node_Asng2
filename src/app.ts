import express from "express";
import orderRoutes from "./routes/orderRoutes";
import studentRoutes from "./routes/studentRoutes";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/orders", orderRoutes);
app.use("/api/students", studentRoutes);

// Server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
