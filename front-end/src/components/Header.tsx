import { Link, useLocation } from "react-router"
import { UserContext } from "../context/UserContext"
import { useContext, useEffect, useState } from "react"
import { LogOut, ShoppingCart, Box, LayoutGrid, Plus } from "lucide-react"
import Cart from "./Cart"
import { CartItemContext } from "../context/CartItemsContext"

const Header = () => {
    const [showCart, setShowCart] = useState<boolean>(false)
    const { user, setUser } = useContext(UserContext)
    const { cartItems, getCartItems } = useContext(CartItemContext)
    const location = useLocation()

    const handleAuthUser = async () => {
        try {
            const response = await fetch("http://localhost:3000/me", {
                credentials: "include"
            })

            if (response.status !== 200) {
                return
            }

            const data = await response.json()
            setUser(data)
        } catch (error) {
            return
        }
    }
    
    const handleLogout = async () => {
        try {
            const response = await fetch("http://localhost:3000/logout", {
                credentials: "include",
                method: "POST"
            })

            if (!response.ok) {
                return
            }

            setUser(null)
        } catch (error) {
            return
        }
    }

    /*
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
    */    

    useEffect(() => {
        handleAuthUser()
        getCartItems()
    }, [])

    const getNavItemClass = (path: string) => {
        const baseClass = "flex justify-center items-center h-8.75 w-7.75 rounded-md border cursor-pointer"    

        if(location.pathname === path) {
            return `${baseClass} bg-[#F2DAAC] text-[#161410]`
        } else {
            return baseClass
        }
    }

    let cartQuantity = 0

    for(let i = 0; i < cartItems.length; i++) {
        cartQuantity += cartItems[i].quantity
    }

    return (
        <div className="bg-[#161410]">
            {showCart && <Cart setShowCart={setShowCart} showCart={showCart} />}
            <div className={`
                flex items-center justify-between 
                w-full md:w-184.25 p-3 mx-auto    
            `}>
                <Link to="/">
                    <img src="./logo.png" alt="" />
                </Link>

                {user ? (
                    <div className="flex gap-8 items-center text-white">                        
                        {user.admin && (
                            <div className={`
                                md:flex hidden gap-2 items-center 
                                text-[#F2DAAC]
                            `}>
                                <Link to="/">
                                    <div className={getNavItemClass("/")}>
                                        <Box size={18} />
                                    </div>
                                </Link>
                                <Link to="/pedidos">
                                    <div className={getNavItemClass("/pedidos")}>
                                        <LayoutGrid size={18} />
                                    </div>
                                </Link>                            
                                <div className={`
                                    flex justify-center items-center
                                    h-8.75 w-7.75 rounded-md border
                                    cursor-pointer    
                                `}>
                                    <Plus size={18} />
                                </div>
                            </div>
                        )}

                        <div className="relative cursor-pointer">
                            <ShoppingCart 
                                size={20} 
                                onClick={() => setShowCart(!showCart)} 
                            />
                            <p className={`
                                flex justify-center items-center
                                rounded-full h-5 w-5 
                                bg-[#F2DAAC] text-[#161410]
                                absolute -top-4 -right-4
                            `}>
                                {cartQuantity}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <p>{user.name}</p> 
                            <LogOut 
                                size={20} 
                                className="cursor-pointer" 
                                onClick={() => handleLogout()} 
                            />
                        </div>
                    </div>
                ) : (
                    <Link to="/login">
                        <div className={`
                            flex items-center justify-center rounded-sm
                            bg-[#F2DAAC] w-32.5 h-8.75
                            cursor-pointer    
                        `}>
                            Entrar
                        </div>
                    </Link>
                )}
            </div>
        </div>
    )
}

export default Header
