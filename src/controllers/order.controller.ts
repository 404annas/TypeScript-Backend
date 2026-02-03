import { Request, Response, NextFunction } from "express";
import { Order } from "../models/order.model.js";

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { items, totalPrice } = req.body;

        const order = await Order.create({
            user: (req as any).user._id,
            items,
            totalPrice
        })
        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
}