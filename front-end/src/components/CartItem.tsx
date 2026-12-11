import { ChevronLeft, ChevronRight, Trash } from "lucide-react"
import { formatterPrice } from "../utils/formatterPrice"
import { useContext } from "react";
import { CartItemContext } from "../context/CartItemsContext";

type CartItemType = {
    title: string;
    price: number;
    img: string;
    id: string;
    quantity: number;
}

const CartItem = ({ title, price, img, id, quantity }: CartItemType) => {
    const { getCartItems } = useContext(CartItemContext)

    const handleIncrease = async () => {
        try {
            const response = await fetch("http://localhost:3000/create-cart-item", {
                method: "POST",
                headers: { "content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ productId: id })
            })

            if (!response.ok) {
                console.log("Erro ao aumentar quantidade")
                return
            }

            await getCartItems()
        } catch (error) {
            console.log(error)
        }
    }

    const handleDecrease = async () => {
        try {
            const response = await fetch("http://localhost:3000/decrease-cart-item", {
                method: "POST",
                headers: { "content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ productId: id })
            })

            if (!response.ok) {
                console.log("Erro ao diminuir quantidade")
                return
            }

            await getCartItems()
        } catch (error) {
            console.log(error)
        }
    }

    const handleRemove = async () => {
        try {
            const response = await fetch(
                `http://localhost:3000/delete-cart-item/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            )

            if (!response.ok) {
                console.log("Erro ao remover item do carrinho")
                return
            }

            await getCartItems()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="flex items-center gap-3">
            <img 
                src={`./${img}`} 
                alt="" 
                className="w-25 rounded-md" 
            />

            <div className="flex-1">
                <p className="text-sm font-bold uppercase">
                    {title}
                </p>
                <p className="text-sm font-bold text-[#848484]">
                    Unitário: {formatterPrice(price)}
                </p>
                <p className="text-sm font-bold">
                    Subtotal: {formatterPrice(price * quantity)}
                </p>

                <div className="flex mt-1 items-center gap-4">
                    <ChevronLeft
                        size={25} 
                        className={`
                            p-1 rounded-md
                            bg-[#C92A0E] text-white 
                            cursor-pointer
                        `}
                        onClick={handleDecrease} 
                    />                
                    <p className="text-sm font-bold">
                        {quantity}
                    </p>                            
                    <ChevronRight 
                        size={25} 
                        className={`
                            p-1 rounded-md
                            bg-[#C92A0E] text-white
                            cursor-pointer
                        `}
                        onClick={handleIncrease}
                    />                            
                </div>
            </div>

            <Trash 
                size={18} 
                className="cursor-pointer"
                onClick={handleRemove}
            />
        </div>
    )
}

export default CartItem
