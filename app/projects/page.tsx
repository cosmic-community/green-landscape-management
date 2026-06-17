import SectionHeading from '@/components/SectionHeading'
import ProjectCard from '@/components/ProjectCard'
import { getProjects } from '@/lib/cosmic'

export const metadata = {
  title: 'Projects | Green Landscape Management',
  description: 'Browse our completed landscaping projects in Whatcom County.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        eyebrow="Our Work"
        title="Project Gallery"
        description="Real transformations for real homeowners. Explore our before & after results."
      />
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No projects available yet.</p>
      )}
    </div>
  )
}