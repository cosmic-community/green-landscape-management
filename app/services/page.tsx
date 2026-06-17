import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata = {
  title: 'Services | Green Landscape Management',
  description: 'Explore our full range of landscaping services in Whatcom County.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        eyebrow="What We Offer"
        title="Our Services"
        description="From lawn care to complete renovations, we offer everything you need for a beautiful front lawn."
      />
      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No services available yet.</p>
      )}
    </div>
  )
}