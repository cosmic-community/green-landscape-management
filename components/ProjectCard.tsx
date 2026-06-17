import Link from 'next/link'
import { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProjectCard({ project }: { project: Project }) {
  const title = getMetafieldValue(project.metadata?.title) || project.title
  const location = getMetafieldValue(project.metadata?.location)
  const afterImage = project.metadata?.after_image
  const beforeImage = project.metadata?.before_image
  const displayImage = afterImage || beforeImage

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300"
    >
      {displayImage && (
        <div className="relative h-56 overflow-hidden">
          <img
            src={`${displayImage.imgix_url}?w=800&h=560&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={400}
            height={280}
          />
          {afterImage && (
            <span className="absolute top-3 right-3 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Before / After
            </span>
          )}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-1">
          {title}
        </h3>
        {location && (
          <p className="text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {location}
          </p>
        )}
      </div>
    </Link>
  )
}