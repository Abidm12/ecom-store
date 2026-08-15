import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Star, Minus, Plus, ShoppingCart, Check } from 'lucide-react'
import { getProductById } from '../api/fakestore'
import { useCart } from '../context/CartContext'
import Loader from '../components/Loader'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function loadProduct() {
      try {
        setLoading(true)
        setError(null)
        setAdded(false)
        setQuantity(1)
        const data = await getProductById(id)
        if (isMounted) setProduct(data)
      } catch (err) {
        if (isMounted) setError(err.message || 'Failed to load product.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadProduct()
    return () => {
      isMounted = false
    }
  }, [id])

  const handleAddToCart = () => {
    if (!product) return
    addToCart(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Loader label="Loading product..." />
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6">
        <p className="mb-4 text-sm text-red-600 dark:text-red-400">
          {error || 'Product not found.'}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 underline dark:text-neutral-300"
        >
          <ArrowLeft size={16} />
          Back to shop
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        <ArrowLeft size={16} />
        Back to shop
      </Link>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 w-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <span className="w-fit rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
            {product.category}
          </span>

          <h1 className="mt-3 text-2xl font-bold text-neutral-900 dark:text-neutral-100 sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-2 flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            <span className="font-medium text-neutral-700 dark:text-neutral-200">
              {product.rating?.rate ?? '—'}
            </span>
            <span className="text-neutral-300 dark:text-neutral-600">
              ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold text-neutral-900 dark:text-neutral-100">
            ${product.price?.toFixed(2)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {product.description}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 text-neutral-600 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center text-sm font-medium dark:text-neutral-100">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2.5 text-neutral-600 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition active:scale-95 ${
                added
                  ? 'bg-green-600'
                  : 'bg-neutral-900 hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200'
              }`}
            >
              {added ? (
                <>
                  <Check size={16} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
