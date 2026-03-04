import { Request, Response } from "express";
import { filterOrdersService } from "../services/orderService";

export const filterOrders = (req: Request, res: Response) => {
  try {
    const items = req.body.items;

    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ message: "Invalid items array" });
    }

    const filteredData = filterOrdersService(items);

    res.status(200).json({
      message: "Orders filtered successfully",
      data: filteredData,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
