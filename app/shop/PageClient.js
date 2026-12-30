'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, FlaskConical, Leaf, Microscope } from 'lucide-react'
import FirstOrderBanner from '@/components/FirstOrderBanner'
import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/products'

export default function ShopPage({ abarReviews = [] }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.gtag?.('event', 'page_view', { page_title: 'Shop', page_location: window.location.href, page_path: '/shop' })
    }
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'page_view', params: { page: 'shop' }, timestamp: new Date().toISOString() })
    }).catch(() => {})
  }, [])

  const availableProducts = products.filter((product) => !product.upcoming || product.comingSoon)

  return (
    <div className="abar-world min-h-screen pb-20">
      <section className="border-b border-[#E2C27E]/15 bg-[radial-gradient(ellipse_at_70%_0%,#3A271C_0%,#1A110C_60%)] py-16 sm:py-20">
        <div className="brand-container">
          <FirstOrderBanner className="mx-auto mb-10 max-w-3xl" />
          <div className="mx-auto max-w-4xl text-center">
            <p className="kicker">Shop BeGood</p>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] [font-stretch:88%] sm:text-7xl">Pick your stack.</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#CFC2AE]">One bar for the next big moment, or five for exam season, interview rounds and every deadline in between.</p>
          </div>
          <div className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-3 text-sm font-semibold text-[#E6DCCB]">
            {['L-Theanine', 'Magnesium glycinate', 'Made with natural ingredients', 'Sweetened with dates'].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full border border-[#E2C27E]/25 px-4 py-2"><Check className="h-4 w-4 text-[#E2C27E]" /> {item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-container py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {availableProducts.map((product) => <ProductCard key={product.id} product={product} initialReviews={(product.bundleOf || product.id) === 'begood-abar-001' ? abarReviews : []} />)}
        </div>
        <p className="mx-auto mt-14 max-w-3xl text-center font-display text-2xl font-bold leading-tight text-[#F3EBDD] [font-stretch:90%] sm:text-[1.9rem]">
          “Remember, your results matter more than the price you are paying here.”
        </p>
      </section>

      <section className="brand-container pb-8">
        <div className="grid overflow-hidden rounded-[2rem] border border-[#E2C27E]/15 bg-[#241812] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="kicker">Why BeGood</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.02em]">Built for the moment before the moment.</h2>
            <p className="mt-5 text-lg leading-8 text-[#CFC2AE]">Preparation is not only what you know. It is also the state you bring with you. A-Bar makes that last pre-performance ritual simple.</p>
            <Link href="/how-it-works" className="mt-7 inline-flex items-center gap-2 font-bold text-[#E2C27E]">Explore how it works <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid border-t border-white/10 sm:grid-cols-3 lg:border-l lg:border-t-0">
            {[
              [FlaskConical, 'Transparent formula', 'Every ingredient is listed on the product page.'],
              [Leaf, 'Made with natural ingredients', 'Oats, almond butter, almond flour, walnuts, pumpkin seeds, cocoa and dates.'],
              [Microscope, 'Research-led', 'Ingredients chosen from published research, with the limits explained on our research page.']
            ].map(([Icon, title, text]) => (
              <div key={title} className="border-b border-white/10 p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 lg:flex lg:flex-col lg:justify-end">
                <Icon className="h-7 w-7 text-[#E2C27E]" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#B9AA93]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
