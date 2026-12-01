import type { Request, Response } from "express";
import { prisma } from "../db.js";

export async function createOrder(req: Request, res: Response) {
    const { user } = req

    const cartItems = await prisma.cartItem.findMany({
        where: { userId: user.id },
        include: { product: true }
    })

    if (cartItems.length === 0) {
        res.status(400).json({ message: "Carrinho vazio" })
        return
    }

    let total = 0

    for (let i = 0; i < cartItems.length; i++) {
        const item = cartItems[i]
        if (!item) continue
        total += item.product.price * item.quantity
    }

    const order = await prisma.order.create({
        data: {
            total: total,
            userId: user.id,
        }
    })

    res.json(order)
}
