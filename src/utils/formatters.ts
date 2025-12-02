export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

export const formatDateTime = (isoString: string): string => {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(new Date(isoString))
}

export const formatEventType = (type: string): string => {
  const typeMap: Record<string, string> = {
    payment: 'Pagamento',
    upsell: 'Upsell'
  }
  return typeMap[type] || type
}
