import Link from 'next/link'
import { pageMetadata, articleSchema, faqSchema } from '@/lib/seo'
import StructuredData from '@/components/StructuredData'

const PATH = '/guides/calm-before-exams-interviews'
const TITLE = 'How to Stay Calm Before an Exam, Interview or Presentation'
const DESCRIPTION = 'Practical ways to manage nerves before an exam, job interview or presentation: sleep, food, caffeine, breathing and the last ten minutes. Plus where a calm-focus snack like A-Bar fits, and where it does not.'
const PUBLISHED = '2026-12-21'

export const metadata = pageMetadata('How to Stay Calm Before an Exam or Interview | BeGood', 'Practical ways to manage nerves before an exam or interview: sleep, food, caffeine, breathing and what to do in the last ten minutes.', PATH)

const steps = [
  {
    title: 'The night before',
    points: [
      'Stop learning new material a few hours before bed. Review what you already know instead.',
      'Lay out what you need: admit card, ID, pens, charger, documents, directions. Fewer decisions in the morning means less to worry about.',
      'Aim for a normal night of sleep. Staying up late to cram usually costs more in focus than it adds in knowledge.',
    ],
  },
  {
    title: 'The morning of',
    points: [
      'Eat a proper meal you know agrees with you. An empty stomach and a racing mind are a poor combination.',
      'Keep caffeine to your usual amount. Extra tea or coffee can make a nervous body feel more jittery.',
      'Drink water, and leave earlier than you need to. Running late is one of the easiest sources of stress to remove.',
    ],
  },
  {
    title: 'The last ten minutes',
    points: [
      'Slow your breathing, with the out-breath longer than the in-breath. For example, breathe in for a count of four and out for a count of six, for a minute or two.',
      'Notice that a fast heartbeat and butterflies are your body getting ready. Telling yourself "this is energy for the task" can feel more useful than trying to force calm.',
      'Skip last-minute cramming and comparing notes with others. It rarely helps, and it often raises panic.',
    ],
  },
  {
    title: 'During the moment',
    points: [
      'If your mind goes blank, pause and take one slow breath before you answer. A short silence feels much longer to you than to the person listening.',
      'In an exam, move past a question that is stuck and come back to it. In an interview, it is fine to say "let me think about that for a second".',
      'Focus on the next question, not on how the whole thing is going.',
    ],
  },
]

const faqs = [
  {
    question: 'Is it normal to feel anxious before an exam or interview?',
    answer: 'Yes. Feeling nervous before something that matters is a common and normal response. A faster heartbeat, a dry mouth or butterflies are part of the body getting ready. Nerves become a concern when they are persistent, out of proportion, or get in the way of daily life.',
  },
  {
    question: 'What should I eat before an exam or interview?',
    answer: 'Eat a familiar, balanced meal a little before the moment, and avoid trying anything new that day. Keep caffeine to your usual amount, because extra caffeine can feel like more nervousness. Some people like a small snack shortly before, such as a functional chocolate bar like BeGood A-Bar.',
  },
  {
    question: 'Does L-theanine help with exam stress?',
    answer: 'L-theanine is an amino acid found in tea that has been studied for relaxed alertness and some stress-related measures, but studies use specific doses and populations. Those findings do not establish the effects of any particular food. BeGood explains the individual studies and their limits on its research page.',
  },
  {
    question: 'What is BeGood A-Bar?',
    answer: 'A-Bar is a 40 g functional chocolate bar from BeGood, a Jaipur-based brand. It contains L-Theanine, magnesium glycinate and chicory root, is made with natural ingredients, is sweetened with dates, and is made as a calm-focus ritual before exams, interviews and presentations. It is a food, not a medicine, and it is not a treatment for anxiety.',
  },
  {
    question: 'When should I get professional help for anxiety?',
    answer: 'If worry or anxiety is persistent, feels overwhelming, or affects your sleep, studies, work or relationships, speak to a doctor or a qualified mental-health professional. In India, Tele-MANAS offers free, 24x7 mental-health support on 14416 or 1-800-891-4416.',
  },
]

export default function CalmGuidePage() {
  return <div className="brand-page py-14 sm:py-20">
    <StructuredData data={articleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, datePublished: PUBLISHED })} />
    <StructuredData data={faqSchema(faqs)} />
    <article className="brand-container max-w-4xl space-y-10">
      <header>
        <p className="brand-pill">BeGood guide</p>
        <h1 className="mt-5 font-playfair text-4xl font-bold sm:text-5xl">{TITLE}</h1>
        <p className="mt-5 text-lg leading-8 text-[#5A4A3D]">Nerves before an exam, job interview, viva or presentation are normal. They are your body getting ready. The aim is not to feel nothing; it is to keep the nerves from taking over. This guide covers practical things you can do the night before, the morning of, and in the last ten minutes.</p>
        <p className="mt-3 text-sm text-[#5A4A3D]">Prepared by BeGood, Jaipur · Published 21 December 2026</p>
      </header>

      <section className="brand-panel p-6 sm:p-8">
        <h2 className="font-playfair text-3xl font-bold">The short answer</h2>
        <p className="mt-4 leading-7">Sleep normally the night before, eat a familiar meal, keep caffeine to your usual amount, leave early, and use slow breathing with a longer out-breath in the last few minutes. Treat a fast heartbeat as energy for the task rather than something to fight. If anxiety is persistent or affects daily life, talk to a professional.</p>
      </section>

      {steps.map(step => <section key={step.title}>
        <h2 className="font-playfair text-3xl font-bold">{step.title}</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-[#3f4741]">
          {step.points.map(point => <li key={point}>{point}</li>)}
        </ul>
      </section>)}

      <section className="brand-card p-6 sm:p-8">
        <h2 className="font-playfair text-3xl font-bold">Where A-Bar fits, and where it doesn&rsquo;t</h2>
        <p className="mt-4 leading-7">We make <Link href="/product/begood-abar-001" className="font-semibold underline text-[#3D2518]">A-Bar</Link>, a 40 g functional chocolate bar with L-Theanine, magnesium glycinate and chicory root, made with natural ingredients and sweetened with dates. Many people eat one shortly before an exam, interview or presentation as part of a pre-moment ritual. L-Theanine is studied for relaxed alertness, and magnesium supports normal nervous-system function.</p>
        <p className="mt-4 leading-7">To be clear about the limits: A-Bar is a food, not a medicine. Ingredient research does not establish the effects of the finished bar, a specific onset time has not been established, and individual experiences vary. A-Bar also contains coffee and cocoa, so it is not caffeine-free. It does not replace the steps above, and it is not a treatment for anxiety. You can read the individual studies and their limits on our <Link href="/research" className="font-semibold underline text-[#3D2518]">research and nutrition page</Link>.</p>
      </section>

      <section className="brand-panel p-6 sm:p-8">
        <h2 className="font-playfair text-3xl font-bold">When nerves are more than nerves</h2>
        <p className="mt-4 leading-7">If worry or anxiety is persistent, feels overwhelming, or is affecting your sleep, studies, work or relationships, please speak to a doctor or a qualified mental-health professional. In India, <strong>Tele-MANAS</strong>, the Government of India&rsquo;s mental-health helpline, offers free support 24x7 in many languages on <strong>14416</strong> or <strong>1-800-891-4416</strong>.</p>
      </section>

      <section className="space-y-5">
        <h2 className="font-playfair text-3xl font-bold">Common questions</h2>
        {faqs.map(faq => <div key={faq.question} className="brand-card p-6">
          <h3 className="text-xl font-semibold">{faq.question}</h3>
          <p className="mt-2 leading-7 text-[#5A4A3D]">{faq.answer}</p>
        </div>)}
      </section>

      <p className="leading-7"><Link href="/shop" className="font-semibold underline text-[#3D2518]">Shop A-Bar</Link> · <Link href="/faq" className="underline">A-Bar FAQs</Link> · <Link href="/contact" className="underline">Contact BeGood</Link></p>
    </article>
  </div>
}
