import { pageMetadata, faqSchema } from '@/lib/seo'
import StructuredData from '@/components/StructuredData'
export const metadata = pageMetadata("A-Bar FAQs: Nutrition, Caffeine, Ingredients & Orders | BeGood", "Answers about BeGood A-Bar sugar, caffeine, calories, ingredients, research, allergies, daily use, delivery and orders.", "/faq")
import Link from 'next/link'
import { ArrowRight, ChevronDown, HelpCircle, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react'
import Button from '@/components/Button'



const groups = [
  {
    title: 'Product & formula',
    questions: [
      {
        question: 'What is BeGood A-Bar?',
        answer: 'A-Bar is a 40 g functional chocolate bar made for calmer, clearer high-stakes moments. Its three key ingredients are L-Theanine, magnesium glycinate and chicory root extract.'
      },
      {
        question: 'What are the full ingredients?',
        answer: 'A-Bar contains dates, almond butter, roasted oats, cocoa butter, almond flour, pumpkin seeds, walnuts, inulin (from chicory), cocoa powder (alkalised), humectant (INS 422), vanilla extract, emulsifier (INS 322, sunflower lecithin), instant coffee, L-Theanine, magnesium glycinate, vitamin E and pink salt. It is made with natural ingredients and sweetened with dates, with no added sugar.'
      },
      {
        question: 'How is the formula intended to work?',
        answer: 'L-Theanine is studied for relaxed-alertness support, magnesium contributes to normal nervous-system and psychological function, and chicory root contributes fibre. These ingredient roles do not establish clinical effects of A-Bar. A-Bar is a functional food, not a medicine, and individual experiences vary.'
      },
      {
        question: 'Is A-Bar vegetarian or vegan?',
        answer: 'A-Bar is vegetarian. It contains oats (gluten) and nuts (almond, walnut); check the pack carefully if you have food allergies or sensitivities.'
      }
    ]
  },
  {
    title: 'Use & experience',
    questions: [
      {
        question: 'When should I eat it?',
        answer: 'Enjoy one bar shortly before an exam, interview, presentation or another high-stakes moment. A specific onset time has not been established for A-Bar. Timing and experience vary between people.'
      },
      {
        question: 'Will it make me drowsy?',
        answer: 'The formula is designed for calm focus rather than sedation. L-Theanine is studied for supporting relaxed alertness, but everyone responds differently.'
      },
      {
        question: 'Can I have it every day?',
        answer: 'A-Bar is a food product, but suitability depends on your diet, age, allergies, health conditions and medicines. Check the label and speak with a qualified healthcare professional if you are pregnant, nursing, managing a health condition or taking medication.'
      },
      {
        question: 'Is A-Bar a treatment for anxiety or stress?',
        answer: 'No. A-Bar is not intended to diagnose, treat, cure or prevent any disease or mental-health condition. If stress or anxiety is persistent or affecting daily life, please seek qualified professional support.'
      }
    ]
  },
  {
    title: 'Orders & care',
    questions: [
      {
        question: 'How should I store the bars?',
        answer: 'Keep A-Bar in a cool, dry place away from direct sunlight and heat. Cocoa-butter bloom can create a pale or marbled surface. If you are unsure about the condition of a bar, contact BeGood before eating it.'
      },
      {
        question: 'Where do you deliver?',
        answer: 'Delivery options and fees are shown clearly in the cart and checkout. Your local delivery band is estimated from the pincode you enter, and self-pickup is available in Jaipur.'
      },
      {
        question: 'Which payment methods are available?',
        answer: 'Online payment is securely handled by Razorpay and can include UPI, cards and netbanking. Cash on delivery is available for eligible products.'
      },
      {
        question: 'What if my order arrives damaged or incorrect?',
        answer: 'If the order is incorrect, incomplete, or its packaging is torn or crushed in transit, contact BeGood within 24 hours with a photo. BeGood reviews exceptions under its published policy; a replacement may be offered at its discretion, and refunds are not guaranteed.'
      }
    ]
  }
]

groups.push(...[
  {
    "title": "Nutrition & dietary needs",
    "questions": [
      {
        "question": "Is A-Bar sugar-free or sweetened naturally?",
        "answer": "A-Bar is not sugar-free, but it has no added sugar. It is sweetened with dates, and one 40 g bar contains 8 g of total sugars, all from its ingredients.",
        "href": "/research"
      },
      {
        "question": "How many calories and how much protein are in one A-Bar?",
        "answer": "One 40 g A-Bar provides 176 kcal, 4.7 g protein, 4.5 g dietary fibre, 9.4 g fat and 8 g total sugars (0 g added sugar), as printed on the pack. The full table is on the product page.",
        "href": "/research"
      },
      {
        "question": "Does A-Bar contain caffeine?",
        "answer": "The ingredient list includes coffee and cocoa, so A-Bar is not caffeine-free; the pack advises avoiding it at night. The supplied nutrition report does not measure caffeine, and a verified amount per bar is not available here. Contact BeGood before choosing it if you need to limit caffeine.",
        "href": "/contact"
      },
      {
        "question": "How much magnesium and L-theanine are in A-Bar?",
        "answer": "One 40 g bar contains 68 mg of magnesium (17% of the RDA) and 140 mg of L-Theanine, as printed on the pack.",
        "href": "/research"
      },
      {
        "question": "Does A-Bar contain nuts or gluten?",
        "answer": "Yes. A-Bar contains oats (gluten) and nuts (almond and walnut). It uses sunflower lecithin, not soy lecithin.",
        "href": "/contact"
      },
      {
        "question": "Is A-Bar suitable for someone with diabetes?",
        "answer": "A-Bar contains carbohydrate and sugars, from dates. It is not presented as a diabetes-specific food. A healthcare professional can help assess the nutrition information against your individual dietary needs.",
        "href": "/research"
      }
    ]
  },
  {
    "title": "Evidence & suitability",
    "questions": [
      {
        "question": "Does A-Bar relieve stress or treat anxiety?",
        "answer": "A-Bar is a functional chocolate food. Ingredient studies do not prove that the finished bar relieves stress or treats anxiety. No human clinical trial of A-Bar is included in the evidence reviewed for this site. It is not a substitute for mental-health care.",
        "href": "/research"
      },
      {
        "question": "How long does A-Bar take to work?",
        "answer": "A predictable onset time has not been established for A-Bar. Customer experiences and ingredient studies do not demonstrate that every bar works within 20 minutes.",
        "href": "/research"
      },
      {
        "question": "Is A-Bar clinically tested or university-approved?",
        "answer": "The supplied laboratory report tests nutritional composition, not clinical effectiveness. The academic opinion letter reviews ingredient literature and the formulation concept; it expressly does not certify efficacy, approve the product or endorse its commercial claims.",
        "href": "/research"
      },
      {
        "question": "Can children, pregnant or breastfeeding people eat A-Bar?",
        "answer": "The pack advises that A-Bar is not for children under 5 (because of its caffeine), or for pregnant or lactating women.",
        "href": "/contact"
      },
      {
        "question": "Can I eat A-Bar while taking medicines or supplements?",
        "answer": "Ask your doctor or pharmacist to review the full ingredient list alongside your medicines and supplements. Do not replace prescribed treatment with A-Bar or assume that a food containing functional ingredients is suitable for everyone.",
        "href": "/research"
      }
    ]
  },
  {
    "title": "Buying A-Bar",
    "questions": [
      {
        "question": "Where can I buy BeGood A-Bar and which packs are available?",
        "answer": "Order through the BeGood shop at begoodshop.in. The catalogue includes a single 40 g A-Bar (₹200) and the A-Bar Five Pack (₹910). Check the product page and checkout for current prices, availability and delivery charges.",
        "href": "/shop"
      },
      {
        "question": "Can I send someone a link with A-Bar already in their cart?",
        "answer": "Yes. Use the link below to open the cart with at least one single A-Bar. The customer can review the quantity, add their delivery details and choose an available payment method before placing the order.",
        "href": "/cart?product=begood-abar-001&quantity=1"
      },
      {
        "question": "What is the shelf life of A-Bar?",
        "answer": "Use the best-before or expiry date printed on your pack and follow its storage instructions. The submitted laboratory report does not establish a shelf life for every batch.",
        "href": "/contact"
      },
      {
        "question": "How do I contact BeGood about an order?",
        "answer": "Call +91 80003 66966, email support@begoodshop.in or use the contact page, and include your order number and a description of the issue. For wrong, missing or transit-damaged items, the published policy asks you to report the issue within 24 hours of delivery with clear photos.",
        "href": "/contact"
      }
    ]
  }
])

export default function FAQPage() {
  return (
    <div className="brand-page min-h-screen pb-20">
      <StructuredData data={faqSchema(groups.flatMap(group => group.questions))} />
      <section className="relative overflow-hidden border-b border-[#e4d8c7] py-16 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#d8c9e8]/40 blur-3xl" />
        <div className="brand-container relative text-center">
          <span className="brand-pill"><HelpCircle className="h-4 w-4" /> Clear answers, no fine print</span>
          <h1 className="mx-auto mt-6 max-w-4xl font-playfair text-5xl font-bold leading-tight text-[#241812] sm:text-6xl">Everything you may want to know before your first bite.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#5A4A3D]">Common questions about A-Bar ingredients, sugar, caffeine, nutrition, research and ordering—answered with product information and clearly stated evidence limits.</p>
        </div>
      </section>

      <section className="brand-container py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-12">
          {groups.map((group, groupIndex) => (
            <div key={group.title} className="grid gap-5 lg:grid-cols-[0.32fr_0.68fr]">
              <div>
                <span className="font-playfair text-5xl font-bold text-[#ded4c5]">0{groupIndex + 1}</span>
                <h2 className="mt-2 text-xl font-bold text-[#241812]">{group.title}</h2>
              </div>
              <div className="space-y-3">
                {group.questions.map((faq) => (
                  <details key={faq.question} className="brand-card group overflow-hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition-colors hover:bg-[#EFE9DE] sm:p-6">
                      <h3 className="font-bold leading-6 text-[#241812]">{faq.question}</h3>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F4EEE2]"><ChevronDown className="h-4 w-4 text-[#3D2518] transition-transform group-open:rotate-180" /></span>
                    </summary>
                    <div className="border-t border-[#e9dfcf] px-5 py-5 leading-7 text-[#5A4A3D] sm:px-6">{faq.answer}{faq.href && <Link href={faq.href} className="mt-3 block font-semibold underline text-[#3D2518]">{faq.href.startsWith('/cart?') ? 'Open the A-Bar cart link' : faq.href === '/research' ? 'Read nutrition and evidence' : faq.href === '/shop' ? 'Browse A-Bar packs' : 'Contact BeGood'}</Link>}</div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="brand-container">
        <div className="grid gap-6 rounded-[2rem] bg-[#1A110C] p-7 text-[#FBF8F2] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div className="flex gap-5"><span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid"><MessageCircle className="h-7 w-7 text-[#bfaed7]" /></span><div><p className="text-xs font-extrabold uppercase tracking-[0.17em] text-[#bfaed7]">Still deciding?</p><h2 className="mt-2 font-playfair text-3xl font-bold sm:text-4xl">Ask us directly.</h2><p className="mt-3 max-w-2xl leading-7 text-[#D9CDBA]">We can help with ingredients, allergies, an order or the right bundle for your routine.</p></div></div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><Link href="/contact"><Button variant="secondary" size="lg">Contact BeGood <ArrowRight className="ml-2 h-5 w-5" /></Button></Link><Link href="/product/begood-abar-001" className="inline-flex items-center justify-center gap-2 py-2 font-bold text-white">View A-Bar <Sparkles className="h-4 w-4" /></Link></div>
        </div>
        <p className="mx-auto mt-6 flex max-w-3xl items-start justify-center gap-2 text-center text-xs leading-5 text-[#6B5D50]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Product information is educational and not medical advice. Always check the pack for the latest ingredient and allergen information.</p>
      </section>
    </div>
  )
}
