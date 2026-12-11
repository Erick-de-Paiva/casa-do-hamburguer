import { X } from "lucide-react"
import Button from "./Button"
import CartItem from "./CartItem"
import { useContext, useEffect } from "react"
import { CartItemContext } from "../context/CartItemsContext"
import { formatterPrice } from "../utils/formatterPrice"

type CartTypeProps = {
    setShowCart: React.Dispatch<React.SetStateAction<boolean>>
    showCart: boolean
}

const Cart = ({ setShowCart, showCart }: CartTypeProps) => {
    // const [cartItems, setCartItems] = useState<CartItemType[]>([])
    const { cartItems, setCartItems, getCartItems } = useContext(CartItemContext)

    const total = cartItems.reduce((acc, item) => {
        return acc + item.product.price * item.quantity
    }, 0)

    async function handleCreateOrder() {
        try {
            const response = await fetch("http://localhost:3000/create-order",{
                method: "POST",
                credentials: "include"
            })

            if (cartItems.length === 0) {
                console.log("Carrinho vazio")
                return
            }

            if (!response.ok) {
                console.log("Erro ao finalizar pedido")
                return
            }

            setCartItems([])
            setShowCart(false)
        } catch (error) {
            console.log(error)
            return
        }
    }

    useEffect(() => {
        getCartItems()
    }, [])

    return (
        <div className={`
            absolute z-1 flex flex-col
            right-0 h-screen w-93.75 p-5
            bg-[#F2DAAC]
        `}>
            <div className="flex justify-between">
                <X 
                    className="cursor-pointer" 
                    onClick={() => setShowCart(!showCart)}
                />
                <p className="font-bold uppercase">Meu carrinho</p>
            </div>

            <div className="flex flex-1 flex-col mt-10 gap-2">
                {cartItems.map((item) => (
                    <CartItem 
                        title={item.product.name} 
                        price={item.product.price} 
                        img={item.product.img}
                        quantity={item.quantity}
                        id={item.product.id} 
                    />
                ))}
            </div>

            <div className="mt-4 border-t pt-4 border-[#161410]/20">
                <p className="mb-4">Total: {formatterPrice(total)}</p>
                <Button title="Finalizar Pedido" onClick={handleCreateOrder} />
            </div>
        </div>
    )
}

export default Cart
