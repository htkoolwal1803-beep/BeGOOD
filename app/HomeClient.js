'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Check, Clock3, Leaf } from 'lucide-react'
import { useCart } from '@/lib/CartContext'
import { getProductById } from '@/lib/products'
import { ABAR_HERO_SRC } from '@/components/HeroPack'

const PACK_CLIP = { clipPath: 'polygon(0 0, 88% 0, 100% 11%, 100% 100%, 0 100%)' }

// The three moments printed on the side panels of the A-Bar box.
const moments = [
  { num: '01', title: 'Deadline', line: 'For the final push before it’s due.' },
  { num: '02', title: 'Interview / Meetings', line: 'For the wait outside the room.' },
  { num: '03', title: 'First date', line: 'For the nerves before you meet.' }
]

const ingredients = [
  { num: '01', name: 'L-Theanine', text: 'An amino acid found in tea, studied for relaxed alertness without drowsiness.' },
  { num: '02', name: 'Magnesium glycinate', text: 'A well-absorbed form of magnesium that supports normal nervous-system function.' },
  { num: '03', name: 'Whole-food base', text: 'Oats, almond butter, almond flour, walnuts, pumpkin seeds, cocoa and dates, in a 40 g bar you can eat anywhere.' }
]

// Customer words as given; "…" marks a cut.
const reviews = [
  { text: 'I had an interview and I was not fully prepared and so was very nervous, but after eating it I gave answers very calmly and luckily cracked it too. Worth every rupee!', name: 'Saksham Jain', role: 'Working professional' },
  { text: 'I was not able to concentrate due to overthinking. After eating the bar … it felt so relaxed and calm. Plus it tastes amazing!', name: 'Siddhant', role: 'Student' },
  { text: 'I was thinking so much about it. I wasted an hour thinking about it and then I ate it and it just all felt so normal and relaxing.', name: 'Shubhe Aditya', role: 'Customer' }
]

function AddButton({ product, className }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)
  if (!product) return null
  return (
    <button
      type="button"
      onClick={() => {
        addToCart(product, { size: product.weight, price: product.price }, 1)
        setAdded(true)
        setTimeout(() => setAdded(false), 1800)
      }}
      className={className}
    >
      {added ? <><Check className="mr-2 h-4 w-4" /> Added to cart</> : 'Add to cart'}
    </button>
  )
}

export default function Home() {
  const single = getProductById('begood-abar-001')
  const fivePack = getProductById('begood-abar-5pack')
  const saving = single && fivePack ? single.price * 5 - fivePack.price : 0
  const [notifyEmail, setNotifyEmail] = useState('')
  const [notifyStatus, setNotifyStatus] = useState('')

  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'page_view', { page_title: 'Home', page_location: window.location.href, page_path: '/' })
    }
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'page_view', params: { page: 'home' }, timestamp: new Date().toISOString(), userAgent: navigator.userAgent })
    }).catch(() => {})
  }, [])

  const handleNotify = async (event) => {
    event.preventDefault()
    setNotifyStatus('loading')
    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: notifyEmail, product: 'P-Powder' })
      })
      const data = await response.json()
      if (!data.success) throw new Error(data.message)
      setNotifyEmail('')
      setNotifyStatus('success')
    } catch {
      setNotifyStatus('error')
    }
  }

  const darkCta = 'inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#241812] px-7 font-bold text-[#F3EBDD] transition-all hover:-translate-y-0.5 hover:bg-[#1A110C]'

  return (
    <div className="abar-world overflow-hidden">
      {/* Hero */}
      <section id="a-bar" className="bg-[radial-gradient(ellipse_at_75%_30%,#3A271C_0%,#1A110C_60%)] py-16 sm:py-24">
        <div className="brand-container grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="kicker">A-Bar · Functional chocolate</p>
            <h1 className="mt-5 font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#F3EBDD] [font-stretch:88%] sm:text-7xl lg:text-[5.5rem]">
              Calm mind.<br />Sharp focus.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#CFC2AE]">
              A 40&nbsp;g functional chocolate bar with L-Theanine and magnesium glycinate, made for the moments you have to perform: the deadline, the interview, the room where everyone is watching.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link href="/product/begood-abar-001" className="cta-brass">Get A-Bar · ₹{single?.price}</Link>
              <Link href="/product/begood-abar-5pack" className="cta-ghost">Five Pack · ₹{fivePack?.price}</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-7 text-sm text-[#B9AA93]">
              <span className="inline-flex items-center gap-2"><Leaf className="h-[18px] w-[18px] text-[#E2C27E]" /> Made with natural ingredients</span>
              <span className="inline-flex items-center gap-2"><Clock3 className="h-[18px] w-[18px] text-[#E2C27E]" /> One bar before the moment</span>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-[8%_6%_-4%_6%] bg-[radial-gradient(closest-side,rgba(226,194,126,0.28),rgba(226,194,126,0))] blur-[10px]" />
            <img
              src={ABAR_HERO_SRC}
              alt="BeGood A-Bar box: a brass axe in a chopping block, with the line Calm mind. Sharp focus."
              width="795"
              height="640"
              fetchPriority="high"
              style={PACK_CLIP}
              className="relative block h-auto w-full shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </section>

      {/* Moments */}
      <section className="bg-[#E9E6DE] py-20 text-[#241812] sm:py-24">
        <div className="brand-container">
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8A6A2E]">Built for the moment that counts</p>
          <h2 className="mt-3.5 max-w-3xl font-display text-4xl font-extrabold leading-none tracking-[-0.03em] [font-stretch:90%] sm:text-[3.25rem]">
            Pressure is part of performing. Your head doesn’t have to be.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {moments.map((m) => (
              <div key={m.num} className="flex min-h-[220px] flex-col justify-between rounded-[20px] bg-[#241812] p-8 text-[#F3EBDD]">
                <span className="font-display text-sm font-bold tracking-[0.12em] text-[#E2C27E]">{m.num}</span>
                <div>
                  <h3 className="font-display text-[2.5rem] font-black uppercase leading-none tracking-[-0.01em] [font-stretch:80%]">{m.title}</h3>
                  <p className="mt-2.5 text-base text-[#CFC2AE]">{m.line}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section id="ingredients" className="py-20 sm:py-28">
        <div className="brand-container grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="kicker">What’s inside</p>
            <h2 className="mt-3.5 font-display text-4xl font-extrabold leading-none tracking-[-0.03em] [font-stretch:90%] sm:text-[3.25rem]">Made with natural ingredients. Nothing to hide.</h2>
            <p className="mt-6 text-[17px] leading-[1.7] text-[#CFC2AE]">
              Rolled oats, almond butter, almond flour, dates, walnuts, chicory, pumpkin seeds, cocoa and coffee, with L-Theanine and magnesium glycinate. Sweetened with dates. Every ingredient is listed on the product page.
            </p>
            <Link href="/research" className="mt-6 inline-flex items-center gap-2 font-bold text-[#E2C27E] hover:text-[#F2D89E]">See the research and its limits <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex flex-col gap-4">
            {ingredients.map((i) => (
              <div key={i.num} className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-5 rounded-[20px] border border-[#E2C27E]/20 bg-white/[0.02] p-7">
                <span className="font-display text-[2.5rem] font-extrabold leading-none text-[#E2C27E]">{i.num}</span>
                <div>
                  <h3 className="text-xl font-bold text-[#F3EBDD]">{i.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#CFC2AE]">{i.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="shop" className="bg-gradient-to-b from-[#241812] to-[#1A110C] py-20 sm:py-28">
        <div className="brand-container">
          <h2 className="text-center font-display text-4xl font-extrabold tracking-[-0.03em] [font-stretch:90%] sm:text-[3.25rem]">Pick your stack</h2>
          <div className="mx-auto mt-12 grid max-w-[920px] gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-3xl bg-[#E9E6DE] p-7 text-[#241812]">
              <Link href="/product/begood-abar-001" className="block">
                <img src="/images/a-bar-box-angled.webp" alt="A-Bar box, angled view" width="945" height="780" className="aspect-[4/3] w-full rounded-[14px] object-contain" />
              </Link>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[1.75rem] font-extrabold">A-Bar</h3>
                <span className="font-display text-[2rem] font-extrabold">₹{single?.price}</span>
              </div>
              <p className="text-[15px] text-[#5A4A3D]">One 40&nbsp;g bar for the next moment that matters.</p>
              <AddButton product={single} className={darkCta} />
            </div>
            <div className="relative flex flex-col gap-4 rounded-3xl bg-[#E2C27E] p-7 text-[#241812]">
              {saving > 0 && <span className="absolute right-5 top-5 z-10 rounded-full bg-[#241812] px-3 py-1.5 text-[13px] font-bold text-[#E2C27E]">Save ₹{saving}</span>}
              <Link href="/product/begood-abar-5pack" className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[#241812]">
                <span className="font-display text-8xl font-black leading-none text-[#E2C27E] [font-stretch:80%]">×5</span>
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#CFC2AE]">A-Bars</span>
              </Link>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[1.75rem] font-extrabold">Five Pack</h3>
                <span className="font-display text-[2rem] font-extrabold">₹{fivePack?.price}</span>
              </div>
              <p className="text-[15px] text-[#4A3A20]">For exam season, interview rounds and every deadline in between.</p>
              <AddButton product={fivePack} className={darkCta} />
            </div>
          </div>
          <p className="mx-auto mt-14 max-w-3xl text-center font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-[#F3EBDD] [font-stretch:90%] sm:text-[1.9rem]">
            “Remember, your results matter more than the price you are paying here.”
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-t border-[#E2C27E]/10 py-20 sm:py-24">
        <div className="brand-container">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] [font-stretch:90%] sm:text-[2.5rem]">From people who’ve had their moment</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="flex flex-col justify-between gap-5 rounded-[20px] bg-[#241812] p-7">
                <blockquote className="text-base leading-[1.65] text-[#E6DCCB]">{r.text}</blockquote>
                <figcaption className="text-sm text-[#B9AA93]"><strong className="text-[#E2C27E]">{r.name}</strong> · {r.role}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-[#9C8E7A]">Individual experiences vary. A-Bar is a food, not a medicine.</p>
        </div>
      </section>

      {/* P-Powder: a different world */}
      <section id="p-powder" className="relative overflow-hidden bg-[linear-gradient(180deg,#1A110C_0%,#3B1D36_22%,#4A2443_100%)] pb-28 pt-32 text-[#FBEDEA] sm:pb-32 sm:pt-36">
        <div aria-hidden="true" className="absolute -bottom-40 -left-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(244,191,184,0.35),rgba(244,191,184,0))]" />
        <div className="brand-container relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="inline-block rounded-full bg-[#F4D3CF] px-3.5 py-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#4A2443]">Coming soon</p>
            <h2 className="mt-6 font-serif text-6xl font-medium leading-none tracking-[-0.02em] sm:text-[5rem]">P-Powder<span className="italic text-[#F4BFB8]">.</span></h2>
            <p className="mt-4 font-serif text-[1.9rem] italic leading-tight text-[#F4D3CF]">For period-day comfort.</p>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-[#E9CFD6]">P-Powder is a tasty, water-mixable powder that you have to take for 4 days, from day -1 to day 3 of your period. It will help you with your muscle cramps, your pain in the abdomen area, and mood regulation. It is made with all natural ingredients, so taking it for an additional 1 to 2 days wouldn’t be harmful if your period is delayed by 1 to 2 days. Launching January–March 2027, exclusively on begoodshop.in.</p>
            <div className="mt-6 max-w-xl rounded-2xl border border-[#F4D3CF]/40 bg-[#F4D3CF]/10 p-4 text-[14px] leading-relaxed text-[#FBEDEA]">
              <p><strong>Please note:</strong> If you have any medical condition, do not consider P-Powder a replacement for treatment. Consult your doctor before consuming it.</p>
              <p className="mt-2"><strong>Do not consume if you are pregnant or trying to conceive.</strong></p>
            </div>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#E9CFD6]">Questions? Call <a href="tel:+918000366966" className="font-semibold text-[#F4D3CF] underline">+91 80003 66966</a> or email <a href="mailto:support@begoodshop.in" className="font-semibold text-[#F4D3CF] underline">support@begoodshop.in</a>.</p>
            <p className="mt-8 text-sm tracking-[0.04em] text-[#D9B3C4]">A new world from BeGood · Same promise: made with natural ingredients</p>
          </div>
          <form onSubmit={handleNotify} className="flex flex-col gap-4 rounded-[28px] bg-[#FBEDEA] p-9 text-[#3B1D36]">
            <h3 className="font-serif text-3xl font-semibold tracking-normal">Be first to know</h3>
            <p className="text-[15px] leading-relaxed text-[#6E4A64]">Join the waitlist and we’ll email you the day P-Powder launches.</p>
            {notifyStatus === 'success' ? (
              <p role="status" className="rounded-[14px] bg-[#F4D3CF] p-4 font-semibold">You’re on the list. We’ll be in touch.</p>
            ) : (
              <>
                <label htmlFor="ppowder-email" className="text-sm font-semibold">Email</label>
                <input
                  id="ppowder-email"
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-[52px] rounded-[14px] border-[1.5px] border-[#D9B3C4] bg-white px-4 text-[#3B1D36] placeholder:text-[#9C7B90] focus:border-[#4A2443] focus:ring-[#4A2443]/20"
                />
                <button type="submit" disabled={notifyStatus === 'loading'} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#4A2443] px-7 font-bold text-[#FBEDEA] transition-all hover:-translate-y-0.5 hover:bg-[#3B1D36] disabled:opacity-60">
                  {notifyStatus === 'loading' ? 'Joining…' : 'Join the waitlist'}
                </button>
                {notifyStatus === 'error' && <p role="alert" className="text-sm text-[#9B2C2C]">That didn’t work. Please check your email and try again.</p>}
              </>
            )}
          </form>
        </div>
      </section>
    </div>
  )
}
