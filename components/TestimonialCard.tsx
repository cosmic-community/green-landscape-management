import { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex text-yellow-400 mb-4">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const clientName = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const location = getMetafieldValue(testimonial.metadata?.location)
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const rating = typeof testimonial.metadata?.rating === 'number' ? testimonial.metadata.rating : 5

  return (
    <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 h-full flex flex-col">
      <StarRating rating={rating} />
      {quote && (
        <blockquote className="text-gray-700 leading-relaxed italic flex-grow mb-6">
          "{quote}"
        </blockquote>
      )}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
          {clientName.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{clientName}</p>
          {location && <p className="text-sm text-gray-500">{location}</p>}
        </div>
      </div>
    </div>
  )
}