import type { Request, Response } from "express";
import { prisma } from "../db.js";

export async function getCartItems(req: Request, res: Response) {
    const cartItems = await prisma.cartItem.findMany({
        include: { user: true }
    })

    res.json(cartItems)
}
