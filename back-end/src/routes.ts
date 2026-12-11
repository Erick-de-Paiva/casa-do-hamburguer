import { Router } from 'express'
import { auth, login, logout, register } from './controller/user-controller.js'
import { authMiddleware } from './middlewares/auth.js'
import { deleteProduct, getProducts } from "./controller/product-controller.js"
import { getCartItems, createCartItems, decreaseCartItem, deleteCartItem } from './controller/cartItem-controller.js'
import { createOrder, getOrders } from './controller/order-controller.js'

export const router = Router()

// Rotas de usuário
router.post("/login", login )
router.post("/register", register)
router.get("/me", authMiddleware, auth)
router.post("/logout", authMiddleware, logout)

// Rotas de produto
router.get("/get-products", getProducts)
router.delete("/delete-product/:id", authMiddleware, deleteProduct)

// Cart
router.get("/get-cart-items", authMiddleware, getCartItems)
router.post("/create-cart-item", authMiddleware, createCartItems)
router.post("/decrease-cart-item", authMiddleware, decreaseCartItem)
router.delete("/delete-cart-item/:productId", authMiddleware, deleteCartItem)

// Orders
router.post("/create-order", authMiddleware, createOrder)
router.get("/get-orders", authMiddleware, getOrders)
