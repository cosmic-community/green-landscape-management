export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  centered?: boolean
}) {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-2xl mx-auto' : ''}`}>
      {eyebrow && (
        <p className="text-primary-600 font-semibold tracking-wide uppercase mb-2">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{title}</h2>
      {description && (
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">{description}</p>
      )}
    </div>
  )
}