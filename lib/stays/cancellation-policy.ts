export const UNREADABLE_CANCELLATION_POLICY =
  'Cancellation terms are listed on the booking page before payment.'

const POLICY_DEADLINES: Record<string, string> = {
  free: '2:00 PM on arrival day',
  flexible: '1 day before arrival',
  semi_flexible: '2 days before arrival',
  semi_moderate: '5 days before arrival',
  moderate: '7 days before arrival',
  firm: '14 days before arrival',
  semi_strict: '30 days before arrival',
  strict: '60 days before arrival',
  strict_60: '60 days before arrival',
  strict_90: '90 days before arrival',
  super_strict: '90 days before arrival',
  super_strict_90: '90 days before arrival',
}

function normalizePolicyCode(code: string): string {
  return code.trim().toLowerCase().replace(/[\s-]+/g, '_')
}

function feeSentence(fee: number | null | undefined): string {
  if (fee === 0) return 'No cancellation fee applies after that.'
  if (fee === 50) return 'After that, the cancellation fee is 50% of the total price.'
  if (fee === 100 || fee == null) return 'After that, no refund is issued.'
  return `After that, the cancellation fee is ${fee}% of the total price.`
}

export function formatGuestyCancellationPolicy(
  policy?: string | null,
  fee?: number | null
): string {
  if (!policy) return UNREADABLE_CANCELLATION_POLICY

  const code = normalizePolicyCode(policy)
  if (code === 'non_refundable' || code === 'nonrefundable') {
    return 'This rate is non-refundable.'
  }

  const deadline = POLICY_DEADLINES[code]
  if (!deadline) return UNREADABLE_CANCELLATION_POLICY

  if (code === 'free') {
    return `Free cancellation until ${deadline}. ${feeSentence(fee)}`
  }

  return `Free cancellation until ${deadline}. ${feeSentence(fee)}`
}
