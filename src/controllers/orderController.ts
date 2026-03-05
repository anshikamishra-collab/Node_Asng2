import { Request, Response } from "express";
import { filterOrdersService } from "../services/orderService";

export const filterOrders = (req: Request, res: Response) => {
  try {
    const items = req.body.items;

    const result = filterOrdersService(items);

    res.status(200).json({
      message: "Filtered successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
};
