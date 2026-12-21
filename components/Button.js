import { cn } from '@/lib/utils'

export default function Button({ children, variant = 'primary', size = 'md', className, ...props }) {
  const baseClasses = 'inline-flex min-h-11 items-center justify-center font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3D2518]/25 focus:ring-offset-2 focus:ring-offset-[#FBF8F2] disabled:cursor-not-allowed disabled:opacity-50'

  const variants = {
    primary: 'bg-[#3D2518] text-white shadow-[0_16px_30px_-18px_rgba(61,37,24,.9)] hover:-translate-y-0.5 hover:bg-[#2A1A10] hover:shadow-[0_20px_38px_-20px_rgba(61,37,24,.95)]',
    secondary: 'border border-[#241812]/12 bg-[#FBF8F2] text-[#241812] hover:-translate-y-0.5 hover:bg-white',
    outline: 'border border-[#3D2518]/40 bg-transparent text-[#3D2518] hover:-translate-y-0.5 hover:border-[#3D2518] hover:bg-[#EFE6D3]/55'
  }

  const sizes = {
    sm: 'rounded-full px-4 py-2 text-sm',
    md: 'rounded-full px-6 py-3 text-sm',
    lg: 'rounded-full px-7 py-3.5 text-base sm:px-8 sm:py-4'
  }

  return (
    <button className={cn(baseClasses, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
