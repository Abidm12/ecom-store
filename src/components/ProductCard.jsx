import { Link } from 'react-router-dom'
import { Star, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col rounded-xl border border-neutral-200 bg-white p-4 transition hover:shadow-lg hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex h-44 items-center justify-center overflow-hidden rounded-lg bg-neutral-50 p-3 dark:bg-neutral-800">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <span className="mt-3 w-fit rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
        {product.category}
      </span>

      <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm font-medium text-neutral-800 dark:text-neutral-100">
        {product.title}
      </h3>

      <div className="mt-1 flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
        <Star size={14} className="fill-amber-400 text-amber-400" />
        <span>{product.rating?.rate ?? '—'}</span>
        <span className="text-neutral-300 dark:text-neutral-600">
          ({product.rating?.count ?? 0})
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          ${product.price?.toFixed(2)}
        </span>
        <button
          onClick={handleAddToCart}
          className="flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white transition hover:bg-neutral-700 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          <ShoppingCart size={14} />
          Add
        </button>
      </div>
    </Link>
  )
}
