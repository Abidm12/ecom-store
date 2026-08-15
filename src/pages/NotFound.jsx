import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <Compass size={48} className="mb-4 text-neutral-300 dark:text-neutral-700" />
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">404</h1>
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
        The page you&apos;re looking for doesn&apos;t exist.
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
