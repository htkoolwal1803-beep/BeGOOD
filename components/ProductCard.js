'use client'

import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import { useCart } from '@/lib/CartContext'
import { useState } from 'react'
import { RatingSummary } from '@/components/ProductReviews'

const PACK_CLIP = { clipPath: 'polygon(0 0, 88% 0, 100% 11%, 100% 100%, 0 100%)' }

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product, { size: product.weight, price: product.price }, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  // P-Powder lives in its own colour world.
  if (product.comingSoon) {
    return (
      <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#4A2443,#3B1D36)] p-7 text-[#FBEDEA]">
        <div>
          <p className="inline-block rounded-full bg-[#F4D3CF] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A2443]">Coming soon</p>
          <h3 className="mt-6 font-serif text-5xl font-medium tracking-[-0.02em]">{product.name}<span className="italic text-[#F4BFB8]">.</span></h3>
          <p className="mt-3 font-serif text-xl italic text-[#F4D3CF]">{product.tagline}</p>
        </div>
        <Link href="/#p-powder" className="mt-10 inline-flex min-h-11 items-center justify-center rounded-full bg-[#FBEDEA] px-5 text-sm font-bold text-[#4A2443] transition-colors hover:bg-white">
          Join the waitlist
        </Link>
      </article>
    )
  }

  const discount = product.compareAtPrice && product.compareAtPrice > product.price
    ? product.compareAtPrice - product.price
    : null
  const isBundle = Boolean(product.bundleQty)

  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-3xl p-6 text-[#241812] transition-transform duration-300 hover:-translate-y-1 ${isBundle ? 'bg-[#E2C27E]' : 'bg-[#E9E6DE]'}`}>
      <Link href={`/product/${product.id}`} className="relative block">
        {discount && (
          <span className="absolute right-3 top-3 z-20 rounded-full bg-[#241812] px-3 py-1.5 text-xs font-bold text-[#E2C27E]">
            Save ₹{discount}
          </span>
        )}
        {isBundle ? (
          <span className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#241812]">
            <span className="font-display text-8xl font-black leading-none text-[#E2C27E] [font-stretch:80%]">×{product.bundleQty}</span>
            <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#CFC2AE]">A-Bars</span>
          </span>
        ) : (
          <span className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-[#241812] p-5">
            <img src={product.image} alt={product.name} width="795" height="640" loading="lazy" style={PACK_CLIP} className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/product/${product.id}`}>
              <h3 className="font-display text-[1.75rem] font-extrabold leading-tight">{product.name}</h3>
            </Link>
            <RatingSummary product={product} className="mt-2" />
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-[2rem] font-extrabold leading-none">₹{product.price}</p>
            {discount && <p className="mt-1 text-sm text-[#5A4A3D] line-through">₹{product.compareAtPrice}</p>}
          </div>
        </div>

        <p className="mt-3 text-[15px] leading-6 text-[#4A3D33]">{product.shortDescription}</p>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <Link href={`/product/${product.id}`} className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-[#241812]/30 px-4 text-sm font-bold transition-colors hover:bg-[#241812]/5">
            View details
          </Link>
          <button
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#241812] px-4 text-sm font-bold text-[#F3EBDD] transition-all hover:bg-[#1A110C]"
          >
            {added ? <><Check className="h-4 w-4" /> Added</> : <><Plus className="h-4 w-4" /> Add to cart</>}
          </button>
        </div>
      </div>
    </article>
  )
}
