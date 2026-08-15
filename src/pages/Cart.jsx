import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } =
    useCart()

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <ShoppingBag size={48} className="mb-4 text-neutral-300 dark:text-neutral-700" />
        <h1 className="text-xl font-semibold text-neutral-800 dark:text-neutral-100">
          Your cart is empty
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Your Cart <span className="text-neutral-400 dark:text-neutral-500">({totalItems})</span>
        </h1>
        <button
          onClick={clearCart}
          className="text-xs font-medium text-neutral-400 underline transition hover:text-red-500 dark:text-neutral-500 dark:hover:text-red-400"
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <Link
                to={`/product/${item.id}`}
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-neutral-50 p-2 dark:bg-neutral-800"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    to={`/product/${item.id}`}
                    className="line-clamp-2 text-sm font-medium text-neutral-800 hover:underline dark:text-neutral-100"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 text-xs capitalize text-neutral-400 dark:text-neutral-500">
                    {item.category}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-neutral-600 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium dark:text-neutral-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-neutral-600 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-neutral-400 transition hover:text-red-500 dark:text-neutral-500 dark:hover:text-red-400"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/"
            className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        <div className="h-fit rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Order Summary
          </h2>

          <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
            <span>Subtotal ({totalItems} items)</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
            <span>Shipping</span>
            <span className="text-green-600 dark:text-green-400">Free</span>
          </div>

          <div className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-base font-semibold text-neutral-900 dark:border-neutral-800 dark:text-neutral-100">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </main>
  )
}
