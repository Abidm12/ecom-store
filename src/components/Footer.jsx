export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center sm:px-6">
        <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
          EcomStore
        </p>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          A frontend demo project built with React, Tailwind CSS, and the Fake Store API.
        </p>
        <p className="text-xs text-neutral-400 dark:text-neutral-500">
          Product data from{' '}
          <a
            href="https://fakestoreapi.com"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-neutral-600 dark:hover:text-neutral-300"
          >
            fakestoreapi.com
          </a>
        </p>
      </div>
    </footer>
  )
}
