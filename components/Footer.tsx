import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-primary-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <span className="text-2xl">🌿</span>
              <span>Green Landscape</span>
            </div>
            <p className="text-primary-200 leading-relaxed">
              Innovative front lawn landscaping ideas for homeowners throughout Whatcom County.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Service Area</h3>
            <p className="text-primary-200 leading-relaxed">
              Proudly serving all of Whatcom County, Washington with lawn care, planting beds,
              irrigation upgrades, and complete landscape renovations.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-10 pt-6 text-center text-primary-300 text-sm">
          © {year} Green Landscape Management. All rights reserved.
        </div>
      </div>
    </footer>
  )
}