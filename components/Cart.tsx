import { Product } from "@/context/ContextProviders"
import { useMycontext } from "@/context/ContextProviders"

const Cart = ({ id, title, image, price, quantity = 1 }: Product) => {
  const { increaseQuantity, decreaseQuantity } = useMycontext()

  const itemTotal = (parseFloat(price) * quantity).toFixed(2)

  return (
    <div className="flex  flex-col md:flex-row items-center justify-between bg-base-300 p-4 rounded-md shadow-md gap-4">
      {/* Left: Image and Title */}
      <div className="flex items-center gap-4 w-full md:w-1/3">
        <img
          src={image}
          alt={title}
          className="w-20 h-20 object-contain rounded"
        />
        <div className="font-semibold text-sm md:text-base line-clamp-2">{title}</div>
      </div>

      {/* Middle: Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          className="btn btn-sm btn-outline"
          onClick={() => decreaseQuantity(id)}
        >−</button>

        <span className="font-medium">{quantity}</span>

        <button
          className="btn btn-sm btn-outline"
          onClick={() => increaseQuantity(id)}
        >+</button>
      </div>

      {/* Right: Price & Total */}
      <div className="flex flex-col items-end">
        <p className="text-sm text-gray-500">Price: ${parseFloat(price).toFixed(2)}</p>
        <p className="text-base font-semibold text-green-600">Total: ${itemTotal}</p>
      </div>
    </div>
  )
}

export default Cart
