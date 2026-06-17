import Link from 'next/link'
import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import ProjectCard from '@/components/ProjectCard'
import TestimonialCard from '@/components/TestimonialCard'
import { getServices, getFeaturedServices, getProjects, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [allServices, featuredServices, projects, testimonials] = await Promise.all([
    getServices(),
    getFeaturedServices(),
    getProjects(),
    getTestimonials(),
  ])

  const servicesToShow = featuredServices.length > 0 ? featuredServices : allServices.slice(0, 3)
  const projectsToShow = projects.slice(0, 3)
  const testimonialsToShow = testimonials.slice(0, 3)

  return (
    <div>
      <Hero />

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Landscaping Services"
          description="Comprehensive solutions to transform your front lawn into a beautiful, thriving outdoor space."
          centered
        />
        {servicesToShow.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesToShow.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No services available yet.</p>
        )}
        <div className="text-center mt-10">
          <Link href="/services" className="text-primary-600 hover:text-primary-700 font-semibold">
            View all services →
          </Link>
        </div>
      </section>

      {/* Projects */}
      {projectsToShow.length > 0 && (
        <section className="bg-primary-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Work"
              title="Recent Projects"
              description="See the dramatic transformations we've achieved for homeowners across Whatcom County."
              centered
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projectsToShow.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/projects" className="text-primary-600 hover:text-primary-700 font-semibold">
                Explore all projects →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonialsToShow.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <SectionHeading
            eyebrow="Happy Clients"
            title="What Our Customers Say"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsToShow.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Transform Your Lawn?
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Let's bring your front lawn landscaping ideas to life. Reach out today for a personalized quote.
          </p>
          <Link
            href="/services"
            className="inline-block bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}