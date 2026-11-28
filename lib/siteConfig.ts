const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://calculaasado.com'
export const SITE_URL = rawUrl.replace(/\/$/, '')

export const SITE_NAME = 'CalculAsado'
export const SITE_DESCRIPTION =
  'Calculadora de asado argentino: cantidades de carne, embutidos y guías para no fallarle al fuego.'
