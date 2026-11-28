import { X } from "lucide-react"
import Button from "./Button"
import CartItem from "./CartItem"

type CartTypeProps = {
    setShowCart: React.Dispatch<React.SetStateAction<boolean>>
    showCart: boolean
}

const Cart = ({ setShowCart, showCart }: CartTypeProps) => {
    return (
        <div className={`
            absolute flex flex-col 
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
                <CartItem />
                <CartItem />
                <CartItem />
            </div>

            <Button title="Finalizar Pedido" />
        </div>
    )
}

export default Cart
