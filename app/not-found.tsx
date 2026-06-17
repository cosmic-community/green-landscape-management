import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center">
        <span className="text-6xl">🌿</span>
        <h1 className="text-4xl font-extrabold text-gray-900 mt-4 mb-2">Page Not Found</h1>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-7 py-3 rounded-full font-semibold transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}