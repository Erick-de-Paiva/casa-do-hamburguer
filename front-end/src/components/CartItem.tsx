import { ChevronLeft, ChevronRight, Trash } from "lucide-react"

const CartItem = () => {
    return (
        <div className="flex items-center gap-3">
            <img 
                src="./duplo-da-casa.png" 
                alt="" 
                className="w-25 rounded-md" 
            />

            <div className="flex-1">
                <p className="font-bold uppercase">
                    Duplo da Casa
                </p>
                <p className="font-bold text-[#848484]">
                    28,90
                </p>

                <div className="flex mt-1 gap-3">
                    <ChevronLeft
                        size={25} 
                        className={`
                            p-1 rounded-md
                            bg-[#C92A0E] text-white 
                            cursor-pointer
                        `} 
                    />                
                    <p className="font-bold">
                        1
                    </p>                            
                    <ChevronRight 
                        size={25} 
                        className={`
                            p-1 rounded-md
                            bg-[#C92A0E] text-white
                            cursor-pointer
                        `} 
                    />                            
                </div>
            </div>

            <Trash size={18} className="cursor-pointer" />
        </div>
    )
}

export default CartItem
