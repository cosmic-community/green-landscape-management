// app/services/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getService, getServices, getMetafieldValue } from '@/lib/cosmic'

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({ slug: service.slug }))
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const description = getMetafieldValue(service.metadata?.description)
  const price = getMetafieldValue(service.metadata?.starting_price)
  const image = service.metadata?.featured_image

  return (
    <div>
      {image && (
        <div className="relative h-72 md:h-96">
          <img
            src={`${image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover"
            width={1200}
            height={400}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
              <h1 className="text-3xl md:text-5xl font-extrabold text-white">{name}</h1>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!image && <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">{name}</h1>}

        <Link href="/services" className="text-primary-600 hover:text-primary-700 font-medium inline-block mb-8">
          ← Back to services
        </Link>

        {price && (
          <div className="inline-block bg-primary-50 text-primary-700 font-semibold px-5 py-2 rounded-full mb-8">
            Starting at {price}
          </div>
        )}

        {description && (
          <div className="prose prose-lg max-w-none text-gray-700">
            <p>{description}</p>
          </div>
        )}

        <div className="mt-12 bg-primary-700 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Interested in this service?</h2>
          <p className="text-primary-100 mb-6">
            Contact us today for a free, personalized estimate.
          </p>
          <Link
            href="/projects"
            className="inline-block bg-white text-primary-700 hover:bg-primary-50 px-7 py-3 rounded-full font-semibold transition-colors"
          >
            See Our Work
          </Link>
        </div>
      </div>
    </div>
  )
}