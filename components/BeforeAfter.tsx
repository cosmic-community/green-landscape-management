import { CosmicImage } from '@/types'

export default function BeforeAfter({
  before,
  after,
  title,
}: {
  before?: CosmicImage
  after?: CosmicImage
  title: string
}) {
  if (!before && !after) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {before && (
        <figure className="relative rounded-2xl overflow-hidden">
          <img
            src={`${before.imgix_url}?w=1000&h=700&fit=crop&auto=format,compress`}
            alt={`${title} - before`}
            className="w-full h-72 object-cover"
            width={500}
            height={350}
          />
          <figcaption className="absolute top-4 left-4 bg-gray-900/80 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
            Before
          </figcaption>
        </figure>
      )}
      {after && (
        <figure className="relative rounded-2xl overflow-hidden">
          <img
            src={`${after.imgix_url}?w=1000&h=700&fit=crop&auto=format,compress`}
            alt={`${title} - after`}
            className="w-full h-72 object-cover"
            width={500}
            height={350}
          />
          <figcaption className="absolute top-4 left-4 bg-primary-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
            After
          </figcaption>
        </figure>
      )}
    </div>
  )
}