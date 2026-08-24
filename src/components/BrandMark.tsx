type BrandMarkProps = {
  compact?: boolean
  inverse?: boolean
}

export function BrandMark({ compact = false, inverse = false }: BrandMarkProps) {
  const classes = ['brand-mark', compact && 'brand-mark--compact', inverse && 'brand-mark--inverse']
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes}>
      <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
      <span>FORMLESS</span>
    </span>
  )
}