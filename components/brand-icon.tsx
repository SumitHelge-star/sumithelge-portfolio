import { cn } from '@/lib/utils'

type BrandIconProps = {
  slug: string
  label?: string
  className?: string
}

/**
 * Renders a brand logo from /public/icons as a monochrome mask so it inherits
 * the current text color and works in both light and dark themes.
 * Logos sourced from theSVG.org; marks remain trademarks of their owners.
 */
export function BrandIcon({ slug, label, className }: BrandIconProps) {
  const url = `url(/icons/${slug}.svg)`
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('inline-block size-4 shrink-0 bg-current', className)}
      style={{
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}
