import type { Request, Response } from "express";
import { prisma } from "../db.js";

export async function createOrder(req: Request, res: Response) {
    try {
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
                items: {
                    create: cartItems.map(item => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.product.price
                    }))
                }
            },
            include: { items: true }
        })

        await prisma.cartItem.deleteMany({
            where: { userId: user.id }
        })

        res.status(201).json(order)
    } catch (error) {
        res.status(500).json({ message: "Erro ao criar pedido" })
        return
    }
}

export async function getOrders(req: Request, res: Response) {
    try {
        if (!req.user.admin) {
            res.status(403).json({ message: "Usuario não autorizado" })
            return
        }

        const orders = await prisma.order.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                user: {
                    select: { id: true, name: true }
                },
                items: {
                    include: {product: true}
                }
            }
        })

        return res.json(orders)
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar pedidos" })
        return
    }
}
