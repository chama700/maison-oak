type IconProps = { size?: number; className?: string }

/** Simple inline brand marks (lucide no longer ships brand icons). */
export function InstagramIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function PinterestIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M10.6 16.8 12.2 9.6c.3-1.3 2.9-1 2.9 1 0 1.9-1.8 3.2-3 2.5" />
      <path d="M10.7 14.6c-.6 1.5-.9 3-.9 3" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 20.5 4.8 16A8.5 8.5 0 1 1 8 19.2z" />
      <path d="M9 9.2c.2 2.6 2.8 5.2 5.8 5.8l1.2-1.3-2-1-.9.7c-.9-.3-1.9-1.2-2.3-2.2l.7-.9-1-2z" />
    </svg>
  )
}
