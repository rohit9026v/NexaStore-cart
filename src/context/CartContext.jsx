import React, { createContext, useState } from 'react'

const CartCon = createContext(null)

const CartContext = ({children}) => {

  const [cart, setCart] = useState([])


  return (
    <CartCon.Provider value={{cart, setCart}}>
      {children}
    </CartCon.Provider>
  )
}

export default CartContext
export {CartCon}