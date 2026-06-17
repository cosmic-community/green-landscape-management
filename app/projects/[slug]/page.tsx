// app/projects/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BeforeAfter from '@/components/BeforeAfter'
import { getProject, getProjects, getMetafieldValue } from '@/lib/cosmic'

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const title = getMetafieldValue(project.metadata?.title) || project.title
  const description = getMetafieldValue(project.metadata?.description)
  const location = getMetafieldValue(project.metadata?.location)
  const gallery = project.metadata?.gallery
  const relatedService = project.metadata?.related_service

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/projects" className="text-primary-600 hover:text-primary-700 font-medium inline-block mb-6">
        ← Back to projects
      </Link>

      <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-2">{title}</h1>
      {location && (
        <p className="text-gray-500 flex items-center gap-1 mb-8">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {location}
        </p>
      )}

      <div className="mb-10">
        <BeforeAfter
          before={project.metadata?.before_image}
          after={project.metadata?.after_image}
          title={title}
        />
      </div>

      {description && (
        <div className="prose prose-lg max-w-none text-gray-700 mb-10">
          <p>{description}</p>
        </div>
      )}

      {gallery && gallery.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((img, idx) => (
              <img
                key={idx}
                src={`${img.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                alt={`${title} gallery image ${idx + 1}`}
                className="w-full h-56 object-cover rounded-xl"
                width={400}
                height={280}
              />
            ))}
          </div>
        </div>
      )}

      {relatedService && (
        <div className="border-t border-gray-100 pt-8">
          <p className="text-gray-600 mb-2">Service used in this project:</p>
          <Link
            href={`/services/${relatedService.slug}`}
            className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-primary-800"
          >
            {getMetafieldValue(relatedService.metadata?.name) || relatedService.title}
            <span>→</span>
          </Link>
        </div>
      )}
    </div>
  )
}