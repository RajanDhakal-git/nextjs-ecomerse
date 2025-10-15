"use client"
import { useMycontext } from "@/context/ContextProviders"
import Cart from "@/components/Cart"

const CartPage = () => {
  const { cartItems, total } = useMycontext()

  return (
    <div className="p-5 max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {cartItems.map(item => (
              <Cart key={item.id} {...item} />
            ))}
          </div>
          <div className="text-right text-xl font-semibold mt-4">
            🧾 Cart Total: ${total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  )
}

export default CartPage
