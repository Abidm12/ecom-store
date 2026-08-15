import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

const initialForm = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  zip: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
}

const inputClass =
  'rounded-lg border border-neutral-200 px-3 py-2.5 text-sm text-neutral-800 outline-none focus:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:border-neutral-500'

export default function Checkout() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock checkout: no real payment processing occurs.
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <CheckCircle2 size={52} className="mb-4 text-green-600 dark:text-green-400" />
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Order Placed!
        </h1>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          This is a demo checkout — no real order was processed or payment taken.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Back to Shop
        </Link>
      </main>
    )
  }

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Your cart is empty.</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 underline dark:text-neutral-300"
        >
          <ArrowLeft size={16} />
          Back to shop
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <button
        onClick={() => navigate('/cart')}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        <ArrowLeft size={16} />
        Back to cart
      </button>

      <h1 className="mb-6 text-2xl font-bold text-neutral-900 dark:text-neutral-100">
        Checkout
      </h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:col-span-2">
          <fieldset className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <legend className="px-1 text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              Shipping Information
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className={`col-span-2 ${inputClass}`}
              />
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className={`col-span-2 ${inputClass}`}
              />
              <input
                required
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street Address"
                className={`col-span-2 ${inputClass}`}
              />
              <input
                required
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="City"
                className={inputClass}
              />
              <input
                required
                name="zip"
                value={form.zip}
                onChange={handleChange}
                placeholder="ZIP / Postal Code"
                className={inputClass}
              />
            </div>
          </fieldset>

          <fieldset className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <legend className="px-1 text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              Payment Details
            </legend>
            <p className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
              Demo only — no real payment is processed.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                name="cardNumber"
                value={form.cardNumber}
                onChange={handleChange}
                placeholder="Card Number"
                maxLength={19}
                className={`col-span-2 ${inputClass}`}
              />
              <input
                required
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
                maxLength={5}
                className={inputClass}
              />
              <input
                required
                name="cvc"
                value={form.cvc}
                onChange={handleChange}
                placeholder="CVC"
                maxLength={4}
                className={inputClass}
              />
            </div>
          </fieldset>

          <button
            type="submit"
            className="rounded-lg bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Place Order — ${totalPrice.toFixed(2)}
          </button>
        </form>

        <div className="h-fit rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Order Summary
          </h2>
          <div className="flex max-h-64 flex-col gap-3 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-neutral-50 p-1.5 dark:bg-neutral-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1">
                  <p className="line-clamp-1 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    {item.title}
                  </p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500">
                    Qty {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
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
        </div>
      </div>
    </main>
  )
}
