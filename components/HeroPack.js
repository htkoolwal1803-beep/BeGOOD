export const ABAR_HERO_SRC = '/images/a-bar-box-front.webp'

// The A-Bar box front.
export default function HeroPack({ className = '' }) {
  return (
    <img
      src={ABAR_HERO_SRC}
      alt="BeGood A-Bar box: a brass axe in a chopping block, with the line Calm mind. Sharp focus."
      width="784"
      height="493"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className={`absolute inset-0 z-10 m-auto h-auto max-h-full w-full object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,.45)] ${className}`}
    />
  )
}
