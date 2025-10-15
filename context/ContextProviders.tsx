"use client"
import axios from "axios"
import React, { createContext, useContext, useEffect, useState } from "react"

export interface Product {
  id: number
  title: string
  description?: string
  price: string
  image: string
  quantity?: number
}


interface MyContextType {
  apiData: Product[]
  cartItems: Product[]
  handeOnCart: (userdata: Product) => void
  increaseQuantity: (id: number) => void
  decreaseQuantity: (id: number) => void
  total: number
}


const Mycontext = createContext<MyContextType>({
  apiData: [],
  cartItems: [],
  handeOnCart: () => { },
  total: 0,
  increaseQuantity: (id: number) => { },
  decreaseQuantity: (id: number) => { }
})

const ContextProviders = ({ children }: { children: React.ReactNode }) => {
  const [apiData, setapiData] = useState<Product[]>([])
  const [cartItems, setcartItems] = useState<Product[]>([])
  const [total, setTotal] = useState<number>(0)

  const getApidata = async () => {
    try {
      const { data } = await axios.get("https://fakestoreapi.com/products")
      setapiData(data)
    } catch (error) {
      console.log("Error fetching API", error)
    }
  }

  const handeOnCart = (userdata: Product) => {
    setcartItems((prev) => {
      const existingItem = prev.find(item => item.id === userdata.id)
      if (existingItem) {
        return prev.map(item =>
          item.id === userdata.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      } else {
        return [...prev, { ...userdata, quantity: 1 }]
      }
    })
  }

  const increaseQuantity = (id: number) => {
    setcartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (id: number) => {
    setcartItems(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 1) }
            : item
        )
    )
  }


  useEffect(() => {
    const subtotal = cartItems.reduce((acc, item) => {
      return acc + parseFloat(item.price) * (item.quantity || 1)
    }, 0)
    setTotal(subtotal)
  }, [cartItems])


  useEffect(() => {
    getApidata()
  }, [])

  return (
    <Mycontext.Provider value={
      {
        apiData,
        cartItems,
        handeOnCart,
        increaseQuantity,
        decreaseQuantity,
        total
      }}>
      {children}
    </Mycontext.Provider>
  )
}

export const useMycontext = () => useContext(Mycontext)

export default ContextProviders
