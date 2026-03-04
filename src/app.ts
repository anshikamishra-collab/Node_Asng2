import express from "express";
import orderRoutes from "./routes/orderRoutes";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", orderRoutes);

// Server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
