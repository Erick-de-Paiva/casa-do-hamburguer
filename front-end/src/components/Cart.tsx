import { X } from "lucide-react"
import Button from "./Button"
import CartItem from "./CartItem"
import { useContext, useEffect } from "react"
import { CartItemContext } from "../context/CartItemsContext"

type CartTypeProps = {
    setShowCart: React.Dispatch<React.SetStateAction<boolean>>
    showCart: boolean
}

const Cart = ({ setShowCart, showCart }: CartTypeProps) => {
    // const [cartItems, setCartItems] = useState<CartItemType[]>([])
    const { cartItems, setCartItems } = useContext(CartItemContext)

    const getCartItems = async () => {
        try {
            const response = await fetch("http://localhost:3000/get-cart-items", {
                credentials: "include"
            })

            if (!response.ok) {
                console.log("Erro ao realizar a requisição")
                return
            }

            const data = await response.json()
            setCartItems(data)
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

            <Button title="Finalizar Pedido" />
        </div>
    )
}

export default Cart
