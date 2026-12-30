'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Brain, Check, ChevronRight, Leaf, Minus, Package, Plus, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import ProductReviews, { RatingSummary } from '@/components/ProductReviews'
import { useCart } from '@/lib/CartContext'
import NutritionTable from '@/components/NutritionTable'
import { DELIVERY_OPTIONS, SHIPPING_CONFIG } from '@/lib/constants'
import { getProductById } from '@/lib/products'

const maxDeliveryFee = Math.max(...DELIVERY_OPTIONS.map((option) => option.fee))
const ingredientIcons = [Brain, Sparkles, Leaf]

function PPowderPage({ product }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const join = async (event) => {
    event.preventDefault()
    setStatus('loading')
    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, product: 'P-Powder' })
      })
      const data = await response.json()
      if (!data.success) throw new Error(data.message)
      setEmail('')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#3B1D36_0%,#4A2443_100%)] py-20 text-[#FBEDEA] sm:py-28">
      <div aria-hidden="true" className="absolute -bottom-40 -left-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(244,191,184,0.35),rgba(244,191,184,0))]" />
      <div className="brand-container relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="inline-block rounded-full bg-[#F4D3CF] px-3.5 py-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#4A2443]">Coming soon</p>
          <h1 className="mt-6 font-serif text-6xl font-medium leading-none tracking-[-0.02em] sm:text-[5rem]">{product.name}<span className="italic text-[#F4BFB8]">.</span></h1>
          <p className="mt-4 font-serif text-[1.9rem] italic leading-tight text-[#F4D3CF]">{product.tagline}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-[#E9CFD6]">{product.fullDescription}</p>
          <div className="mt-6 max-w-xl rounded-2xl border border-[#F4D3CF]/40 bg-[#F4D3CF]/10 p-4 text-[14px] leading-relaxed text-[#FBEDEA]">
            <p><strong>Please note:</strong> If you have any medical condition, do not consider P-Powder a replacement for treatment. Consult your doctor before consuming it.</p>
            <p className="mt-2"><strong>Do not consume if you are pregnant or trying to conceive.</strong></p>
          </div>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#E9CFD6]">Questions? Call <a href="tel:+918000366966" className="font-semibold text-[#F4D3CF] underline">+91 80003 66966</a> or email <a href="mailto:support@begoodshop.in" className="font-semibold text-[#F4D3CF] underline">support@begoodshop.in</a>.</p>
        </div>
        <form onSubmit={join} className="flex flex-col gap-4 rounded-[28px] bg-[#FBEDEA] p-9 text-[#3B1D36]">
          <h2 className="font-serif text-3xl font-semibold tracking-normal">Be first to know</h2>
          <p className="text-[15px] leading-relaxed text-[#6E4A64]">Join the waitlist and we’ll email you the day {product.name} launches.</p>
          {status === 'success' ? (
            <p role="status" className="rounded-[14px] bg-[#F4D3CF] p-4 font-semibold">You’re on the list. We’ll be in touch.</p>
          ) : (
            <>
              <label htmlFor="waitlist-email" className="text-sm font-semibold">Email</label>
              <input id="waitlist-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="min-h-[52px] rounded-[14px] border-[1.5px] border-[#D9B3C4] bg-white px-4 text-[#3B1D36] placeholder:text-[#9C7B90]" />
              <button type="submit" disabled={status === 'loading'} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#4A2443] px-7 font-bold text-[#FBEDEA] transition-all hover:bg-[#3B1D36] disabled:opacity-60">
                {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
              </button>
              {status === 'error' && <p role="alert" className="text-sm text-[#9B2C2C]">That didn’t work. Please check your email and try again.</p>}
            </>
          )}
        </form>
      </div>
    </div>
  )
}

export default function ProductPage({ product, initialReviews = [] }) {
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!product || typeof window === 'undefined') return
    window.gtag?.('event', 'view_item', {
      items: [{ item_id: product.id, item_name: product.name, price: product.price }]
    })
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'product_view',
        params: { productId: product.id, productName: product.name },
        timestamp: new Date().toISOString()
      })
    }).catch(() => {})
  }, [product])

  if (!product) {
    return (
      <div className="abar-world flex min-h-[70vh] items-center justify-center px-4 py-20">
        <div className="max-w-md rounded-3xl bg-[#241812] p-8 text-center">
          <h1 className="font-display text-3xl font-bold">Product not found</h1>
          <p className="mt-3 text-[#CFC2AE]">This product may have moved or is no longer available.</p>
          <Link href="/shop" className="cta-brass mt-7">Back to shop</Link>
        </div>
      </div>
    )
  }

  if (product.comingSoon) return <PPowderPage product={product} />

  const handleAddToCart = () => {
    addToCart(product, { size: product.weight, price: product.price }, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addToCart(product, { size: product.weight, price: product.price }, quantity)
    window.location.href = '/checkout'
  }

  const isAbar = product.id.startsWith('begood-abar')
  const fivePack = product.id === 'begood-abar-001' ? getProductById('begood-abar-5pack') : null
  const saving = product.compareAtPrice > product.price ? product.compareAtPrice - product.price : 0

  return (
    <div className="abar-world min-h-screen pb-20">
      <div className="brand-container pt-6 sm:pt-8">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#B9AA93]" aria-label="Breadcrumb">
          <Link href="/shop" className="transition-colors hover:text-[#E2C27E]">Shop</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="truncate text-[#F3EBDD]">{product.name}</span>
        </nav>

        <section className="grid gap-10 lg:grid-cols-[1.03fr_0.97fr] lg:gap-14">
          <div className="relative flex min-h-[340px] items-center justify-center rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_35%,#3A271C_0%,#241812_70%)] p-8 sm:min-h-[480px] sm:p-12">
            {product.bundleQty ? (
              <div className="flex flex-col items-center gap-3">
                <img src={product.image} alt="A-Bar box" width="784" height="493" className="w-[70%] shadow-[0_30px_60px_rgba(0,0,0,0.5)]" />
                <span className="font-display text-6xl font-black text-[#E2C27E] [font-stretch:80%]">×{product.bundleQty}</span>
              </div>
            ) : (
              <img src={product.image} alt="BeGood A-Bar box: a brass axe in a chopping block, with the line Calm mind. Sharp focus." width="784" height="493" className="w-full max-w-[560px] shadow-[0_40px_80px_rgba(0,0,0,0.55)]" />
            )}
            {isAbar && (
              <div className="absolute left-5 top-5 rounded-full border border-[#E2C27E]/30 bg-[#1A110C]/80 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E2C27E] backdrop-blur">
                Functional chocolate · 40 g
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <p className="kicker">{product.category}</p>
            <h1 className="mt-3 font-display text-5xl font-extrabold leading-none tracking-[-0.03em] [font-stretch:88%] sm:text-6xl">{product.name}</h1>
            <p className="mt-5 text-lg leading-8 text-[#CFC2AE]">{product.shortDescription}</p>
            <RatingSummary product={product} initialReviews={initialReviews} className="mt-5" dark />

            <div className="mt-7 flex flex-wrap items-end gap-x-3 gap-y-2 border-y border-[#E2C27E]/15 py-6">
              <span className="font-display text-5xl font-extrabold text-[#F3EBDD]">₹{product.price}</span>
              {saving > 0 && <span className="pb-1.5 text-xl text-[#9C8E7A] line-through">₹{product.compareAtPrice}</span>}
              {saving > 0 && <span className="mb-1.5 rounded-full bg-[#E2C27E] px-3 py-1 text-sm font-bold text-[#1A110C]">Save ₹{saving}</span>}
              {product.weight && <span className="pb-1.5 text-sm font-semibold text-[#B9AA93]">{product.weight}</span>}
            </div>

            {product.keyAspects?.length > 0 && (
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {product.keyAspects.slice(0, 6).map((aspect) => (
                  <div key={aspect} className="flex items-start gap-2 rounded-xl border border-[#E2C27E]/15 bg-white/[0.03] px-3 py-3 text-sm font-medium text-[#E6DCCB]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C27E]" /> {aspect}
                  </div>
                ))}
              </div>
            )}

            <div className="mt-auto pt-7">
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="text-sm font-bold">Quantity</span>
                <div className="flex items-center rounded-full border border-[#E2C27E]/30 p-1">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/10"><Minus className="h-4 w-4" /></button>
                  <span className="w-10 text-center font-bold" aria-live="polite">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/10"><Plus className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button onClick={handleBuyNow} className="cta-brass w-full">Buy now <ArrowRight className="ml-2 h-4 w-4" /></button>
                <button onClick={handleAddToCart} className="cta-ghost w-full">{added ? 'Added to cart' : 'Add to cart'}</button>
              </div>
              <p className="mt-4 text-center text-xs leading-5 text-[#B9AA93]">
                {product.price >= SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD
                  ? 'Free delivery on this item.'
                  : `Delivery free to ₹${maxDeliveryFee} depending on distance · Free from ₹${SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD}, or from ₹${SHIPPING_CONFIG.FIRST_ORDER_FREE_SHIPPING_THRESHOLD} on your first order.`}
              </p>
              {fivePack && (
                <p className="mt-3 text-center text-sm">
                  <Link href={`/product/${fivePack.id}`} className="font-semibold text-[#E2C27E] underline">A-Bar Five Pack: ₹{fivePack.price}, save ₹{fivePack.compareAtPrice - fivePack.price}</Link>
                </p>
              )}
              <p className="mt-5 text-center font-display text-lg font-bold leading-snug text-[#E2C27E]">“Remember, your results matter more than the price you are paying here.”</p>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            [Package, 'Carefully packed', 'Protected for the journey'],
            [ShieldCheck, 'Secure checkout', 'Razorpay encrypted payment'],
            [Truck, 'Delivery clarity', 'Charges shown before payment']
          ].map(([Icon, title, text]) => (
            <div key={title} className="flex items-center gap-4 rounded-2xl border border-[#E2C27E]/15 bg-[#241812] p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E2C27E]/15"><Icon className="h-5 w-5 text-[#E2C27E]" /></span>
              <div><p className="font-bold">{title}</p><p className="text-sm text-[#B9AA93]">{text}</p></div>
            </div>
          ))}
        </section>

        <div className="mx-auto mt-20 max-w-6xl space-y-20">
          <section className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="kicker">Formula focus</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">Three ingredients at the centre.</h2>
              <p className="mt-5 text-lg leading-8 text-[#CFC2AE]">What is in the bar and why it is there, in plain language.</p>
              <Link href="/how-it-works" className="mt-6 inline-flex items-center gap-2 font-bold text-[#E2C27E]">See how it works <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {product.ingredients?.map((ingredient, index) => {
                const Icon = ingredientIcons[index % ingredientIcons.length]
                return (
                  <article key={ingredient.name} className="rounded-[20px] border border-[#E2C27E]/20 bg-white/[0.02] p-5 sm:p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#E2C27E]/15"><Icon className="h-6 w-6 text-[#E2C27E]" /></span>
                    <h3 className="mt-5 text-xl font-bold">{ingredient.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#CFC2AE]">{ingredient.benefit}</p>
                  </article>
                )
              })}
            </div>
          </section>

          {product.fullIngredients?.length > 0 && (
            <section className="overflow-hidden rounded-[1.75rem] bg-[#E9E6DE] text-[#241812]">
              <div className="border-b border-[#241812]/10 p-6 sm:p-8">
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6A2E]">Complete formula · Made with natural ingredients</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Every ingredient, clearly listed.</h2>
                <p className="mt-3 text-[#5A4A3D]">Everything that goes into the bar.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4">
                {product.fullIngredients.map((ingredient, index) => (
                  <div key={ingredient.name} className="flex min-h-[76px] items-start gap-3 border-b border-[#241812]/10 p-5 sm:border-r">
                    <span className="mt-0.5 text-xs font-bold text-[#8A6A2E]">{String(index + 1).padStart(2, '0')}</span>
                    <p className="font-semibold leading-5">{ingredient.name}</p>
                  </div>
                ))}
              </div>
              <p className="px-6 py-4 text-xs leading-5 text-[#5A4A3D] sm:px-8">Allergens: contains oats (gluten) and nuts (almond, walnut). Contains caffeine; avoid at night. Not for children under 5, or pregnant or lactating women.</p>
            </section>
          )}

          {isAbar && <NutritionTable />}

          {product.howItWorks && (
            <section className="grid gap-6 rounded-[2rem] border border-[#E2C27E]/15 bg-[#241812] p-6 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:p-12">
              <div><p className="kicker">How it works</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.02em]">A simple ritual, not a complicated routine.</h2></div>
              <p className="text-lg leading-8 text-[#E6DCCB]">{product.howItWorks}</p>
            </section>
          )}

          {product.occasions?.length > 0 && (
            <section>
              <div className="text-center"><p className="kicker">Made for real moments</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.02em]">When to reach for A-Bar.</h2></div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {product.occasions.map((occasion) => <div key={occasion} className="flex items-center gap-3 rounded-2xl border border-[#E2C27E]/15 bg-[#241812] p-5"><Check className="h-5 w-5 shrink-0 text-[#E2C27E]" /><span className="font-semibold text-[#E6DCCB]">{occasion}</span></div>)}
              </div>
            </section>
          )}

          {product.usage && <section className="rounded-[1.75rem] border border-[#E2C27E]/25 bg-[#E2C27E]/10 p-6 sm:p-8"><p className="kicker">How to enjoy it</p><p className="mt-3 text-lg leading-8 text-[#E6DCCB]">{product.usage}</p></section>}

          <ProductReviews product={product} initialReviews={initialReviews} />
        </div>
      </div>
    </div>
  )
}
