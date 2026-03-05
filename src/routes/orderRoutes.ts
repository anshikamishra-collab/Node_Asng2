import express from "express";
import { filterOrders } from "../controllers/orderController";

const router = express.Router();

router.post("/filter", filterOrders);

export default router;
