import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import BrandLogo from '@/components/BrandLogo'

const explore = [
  ['/shop', 'Shop A-Bar'],
  ['/#p-powder', 'P-Powder (coming soon)'],
  ['/how-it-works', 'How it works'],
  ['/research', 'Research & nutrition'],
  ['/guides/calm-before-exams-interviews', 'Calm before exams & interviews'],
  ['/about', 'Our story'],
  ['/faq', 'Questions'],
  ['/contact', 'Contact']
]

export default function Footer() {
  return (
    <footer className="border-t border-[#E2C27E]/15 bg-[#120B08] text-[#F3EBDD]">
      <div className="brand-container py-14 sm:py-18 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.65fr_0.65fr]">
          <div>
            <Link href="/" className="block w-[180px]" aria-label="BeGood home">
              <BrandLogo />
            </Link>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#CFC2AE]">
              Functional food for human performance. Made with natural ingredients in Jaipur, India.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="mailto:support@begoodshop.in" className="inline-flex items-center gap-2 rounded-full border border-[#E2C27E]/30 px-4 py-2.5 text-sm font-semibold text-[#F3EBDD] transition-colors hover:border-[#E2C27E]">
                <Mail className="h-4 w-4 text-[#E2C27E]" /> support@begoodshop.in
              </a>
              <a href="tel:+918000366966" className="inline-flex items-center gap-2 rounded-full border border-[#E2C27E]/30 px-4 py-2.5 text-sm font-semibold text-[#F3EBDD] transition-colors hover:border-[#E2C27E]">
                <Phone className="h-4 w-4 text-[#E2C27E]" /> +91 80003 66966
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-[#CFC2AE]">
                <MapPin className="h-4 w-4 text-[#E2C27E]" /> Jaipur, India
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E2C27E]">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex items-center gap-1 text-[#D9CDBA] transition-colors hover:text-[#E2C27E]">
                    {label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E2C27E]">Customer care</p>
            <ul className="mt-5 space-y-3 text-sm text-[#D9CDBA]">
              <li><Link href="/profile?tab=orders" className="hover:text-[#E2C27E]">Track orders</Link></li>
              <li><Link href="/refund" className="hover:text-[#E2C27E]">Refund policy</Link></li>
              <li><Link href="/privacy" className="hover:text-[#E2C27E]">Privacy policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#E2C27E]">Terms & conditions</Link></li>
            </ul>
            <p className="mt-7 inline-flex items-start gap-2 text-xs leading-5 text-[#B9AA93]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Secure checkout powered by Razorpay
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs leading-5 text-[#9C8E7A] sm:flex-row sm:items-end sm:justify-between">
          <p>© {new Date().getFullYear()} BeGood. All rights reserved.</p>
          <p className="max-w-2xl sm:text-right">
            A-Bar and P-Powder are foods, not medicines. They are not intended to diagnose, treat, cure or prevent any disease. Individual experiences may vary.
          </p>
        </div>
      </div>
    </footer>
  )
}
