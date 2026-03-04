import express from "express";
import { filterOrders } from "../controllers/orderController";
import { handleStudents } from "../controllers/studentController";

const router = express.Router();

// Assignment 1 - Filter Orders
router.post("/orders", filterOrders);

// Assignment 4 - Student Operations
router.post("/students", handleStudents);

export default router;
