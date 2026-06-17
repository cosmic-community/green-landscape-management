import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://imgix.cosmicjs.com/39ede090-6a1e-11f1-8dfe-457508ece1b8-autopilot-photo-1558904541-efa843a96f01-1781681347856.jpeg?w=2400&h=1200&fit=crop&auto=format,compress"
          alt="Beautiful landscaped front lawn"
          className="w-full h-full object-cover"
          width={1200}
          height={600}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-900/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40">
        <div className="max-w-2xl">
          <p className="text-primary-200 font-semibold tracking-wide uppercase mb-4">
            Serving Whatcom County
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Innovative Front Lawn Landscaping Ideas
          </h1>
          <p className="text-lg md:text-xl text-primary-50 leading-relaxed mb-8">
            From lawn care and planting beds to irrigation upgrades and complete renovations, our
            team delivers beautiful results that exceed expectations.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services"
              className="bg-white text-primary-700 hover:bg-primary-50 px-7 py-3 rounded-full font-semibold transition-colors"
            >
              View Our Services
            </Link>
            <Link
              href="/projects"
              className="bg-primary-600 hover:bg-primary-500 text-white px-7 py-3 rounded-full font-semibold transition-colors"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}