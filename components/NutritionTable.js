import Link from 'next/link'
import { nutrition } from '@/lib/nutrition.mjs'

export default function NutritionTable() {
  return <section className="brand-panel p-6 sm:p-8" aria-labelledby="abar-nutrition">
    <p className="brand-pill">No added sugar · Sweetened with dates</p>
    <h2 id="abar-nutrition" className="mt-4 font-playfair text-3xl font-bold">A-Bar nutrition</h2>
    <p className="mt-3 leading-7 text-[#5A4A3D]">Serving: one 40 g bar. For the Five Pack, the values below are for one bar, not the whole pack.</p>
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">A-Bar nutrition per 100 g, per 40 g bar and percentage of RDA</caption>
        <thead><tr className="border-b border-[#d9cbb5]"><th scope="col" className="p-3">Nutrient</th><th scope="col" className="p-3">Per 100 g</th><th scope="col" className="p-3">Per 40 g bar</th><th scope="col" className="p-3">%RDA</th></tr></thead>
        <tbody>{nutrition.map(([name, per100, perBar, rda]) => <tr key={name} className="border-b border-[#e9dfcf]"><th scope="row" className="p-3 font-medium">{name}</th><td className="p-3 whitespace-nowrap">{per100}</td><td className="p-3 whitespace-nowrap">{perBar}</td><td className="p-3 whitespace-nowrap">{rda}</td></tr>)}</tbody>
      </table>
    </div>
    <p className="mt-5 text-sm leading-6 text-[#5A4A3D]">Values as printed on the A-Bar pack.</p>
    <p className="mt-3 text-sm leading-6 text-[#5A4A3D]"><strong>Allergens:</strong> contains oats (gluten) and nuts (almond, walnut). <strong>Advisory:</strong> contains caffeine; avoid at night. Not for children under 5 (because of the caffeine), or pregnant or lactating women. Store below 25°C in a cool, dry place away from sunlight.</p>
    <Link href="/research" className="mt-4 inline-block font-semibold underline text-[#3D2518]">Read about the evidence and its limits</Link>
  </section>
}
