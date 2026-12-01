import Link from 'next/link';
import { DESIGN_STYLES } from '@/lib/types';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
      <header className="border-b border-amber-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
              </svg>
              <span className="text-xl font-bold text-zinc-900 dark:text-white">DesignSpace</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link href="/products" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                Products
              </Link>
              <Link href="/styles" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                Styles
              </Link>
              <Link href="/ai-tools" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                AI Tools
              </Link>
              <Link
                href="/auth/signin"
                className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors"
              >
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            AI-Powered Design Assistant Now Live
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-zinc-900 dark:text-white mb-6 leading-tight">
            Design Your Dream Space
            <br />
            <span className="text-amber-600 dark:text-amber-400">With Intelligence</span>
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Create stunning interior designs with AI-powered room planning, 3D visualization, smart furniture recommendations,
            and real-time collaboration. From concept to reality in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="w-full sm:w-auto bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-amber-800 transition-colors shadow-lg shadow-amber-700/30"
            >
              Start Designing Free
            </Link>
            <Link
              href="/demo"
              className="w-full sm:w-auto border-2 border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 px-8 py-4 rounded-lg text-lg font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Watch Demo
            </Link>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
              title="AI Room Planner"
              description="Upload a photo or enter dimensions. Our AI generates optimized layouts, furniture placement, and traffic flow analysis instantly."
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828L11 18.343" />
                </svg>
              }
              title="Smart Style Matching"
              description="Discover your design DNA. AI analyzes your preferences and recommends cohesive style palettes, color schemes, and material combinations."
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              }
              title="3D Visualization"
              description="Walk through your design in real-time 3D. Adjust lighting, materials, and camera angles. Export photorealistic renders."
            />
          </div>
        </section>

        <section className="bg-zinc-100 dark:bg-zinc-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-12">
              Explore Design Styles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DESIGN_STYLES.map((style) => (
                <StyleCard key={style.id} style={style} />
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
                Professional Product Catalog
              </h2>
              <p className="text-zinc-600 dark:text-zinc-300 mb-6 leading-relaxed">
                Browse 10,000+ curated furniture pieces from top brands. Filter by style, dimensions, price, materials, and availability.
                Each product includes 3D models, AR preview, and detailed specifications.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Real-time inventory & pricing',
                  '3D/AR visualization for every product',
                  'Detailed specs: dimensions, materials, care',
                  'Style compatibility scoring',
                  'Budget tracking & cost estimation'
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200">
                    <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-amber-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-800 transition-colors"
              >
                Browse Catalog
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="relative aspect-video bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-32 h-32 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Space?</h2>
            <p className="text-zinc-300 mb-8 max-w-2xl mx-auto">
              Join 50,000+ designers and homeowners creating beautiful spaces with DesignSpace.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/auth/signup"
                className="w-full sm:w-auto bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-amber-700 transition-colors"
              >
                Start Free Trial
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto border-2 border-zinc-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-zinc-800 transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
                </svg>
                <span className="text-xl font-bold text-zinc-900 dark:text-white">DesignSpace</span>
              </div>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                AI-powered interior design platform for creating beautiful, functional spaces.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white mb-4">Product</h4>
              <ul className="space-y-2 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><Link href="/dashboard" className="hover:text-amber-600 transition-colors">Dashboard</Link></li>
                <li><Link href="/products" className="hover:text-amber-600 transition-colors">Product Catalog</Link></li>
                <li><Link href="/styles" className="hover:text-amber-600 transition-colors">Design Styles</Link></li>
                <li><Link href="/ai-tools" className="hover:text-amber-600 transition-colors">AI Tools</Link></li>
                <li><Link href="/pricing" className="hover:text-amber-600 transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><Link href="/blog" className="hover:text-amber-600 transition-colors">Blog</Link></li>
                <li><Link href="/help" className="hover:text-amber-600 transition-colors">Help Center</Link></li>
                <li><Link href="/api-docs" className="hover:text-amber-600 transition-colors">API Docs</Link></li>
                <li><Link href="/community" className="hover:text-amber-600 transition-colors">Community</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white mb-4">Company</h4>
              <ul className="space-y-2 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><Link href="/about" className="hover:text-amber-600 transition-colors">About</Link></li>
                <li><Link href="/careers" className="hover:text-amber-600 transition-colors">Careers</Link></li>
                <li><Link href="/press" className="hover:text-amber-600 transition-colors">Press</Link></li>
                <li><Link href="/contact" className="hover:text-amber-600 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-500 dark:text-zinc-400 text-sm">
            <p>© 2025 DesignSpace. Built with Next.js by <a href="https://github.com/saibi-codes" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">Muhammad Sohaib Naeem</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl p-6 border border-zinc-200 dark:border-zinc-700 hover:border-amber-200 dark:hover:border-amber-800 transition-colors">
      <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-300">{description}</p>
    </div>
  );
}

function StyleCard({ style }: { style: typeof DESIGN_STYLES[0] }) {
  return (
    <Link href={`/styles/${style.id}`} className="group block">
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl font-bold text-white mb-1">{style.name}</h3>
          <p className="text-white/80 text-sm mb-3">{style.description}</p>
          <div className="flex flex-wrap gap-1">
            {style.colorPalette.slice(0, 5).map((color, i) => (
              <span key={i} className="w-6 h-6 rounded border border-white/20" style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}