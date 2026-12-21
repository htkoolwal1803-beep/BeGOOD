// The BeGood wordmark as printed on the A-Bar box: "Be Good" with the
// lilac leaf on the first "o". Cream for dark backgrounds, brown for light.
export default function BrandLogo({ className = '', tone = 'cream' }) {
  const src = tone === 'brown' ? '/brand/begood-logo-brown.png' : '/brand/begood-logo-cream.png'
  return (
    <img
      src={src}
      alt="BeGood"
      width="820"
      height="166"
      className={`block h-auto w-full object-contain ${className}`}
    />
  )
}
