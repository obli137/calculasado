import { track } from '@vercel/analytics'

export const AnalyticsEvents = {
  CALCULAR_ASADO: 'calcular_asado',
  COMPARTIR_WHATSAPP: 'compartir_whatsapp',
  CARNICERIAS_BUSCAR: 'carnicerias_buscar',
  CARNICERIAS_SELECCIONAR: 'carnicerias_seleccionar',
  SOBRAS_CALCULAR: 'sobras_calcular',
  GUIA_VER: 'guia_ver',
  CHECKLIST_COMPLETAR: 'checklist_completar',
  RECURSO_CTA_CLICK: 'recurso_cta_click',
} as const

export type AnalyticsEventName =
  (typeof AnalyticsEvents)[keyof typeof AnalyticsEvents]

type EventProps = {
  calcular_asado: {
    total_invitados: number
    hombres: number
    mujeres: number
    ninos: number
    modalidad: 'al_pan' | 'al_plato'
  }
  compartir_whatsapp: {
    total_invitados: number
    modalidad: 'al_pan' | 'al_plato'
  }
  carnicerias_buscar: {
    tiene_resultados: boolean
    cantidad_resultados: number
  }
  carnicerias_seleccionar: {
    tiene_rating: boolean
  }
  sobras_calcular: {
    kg_rango: 'minimo' | 'poco' | 'moderado' | 'mucho'
    tipo_sobra: string
  }
  guia_ver: {
    slug: string
  }
  checklist_completar: {
    items_completados: number
    items_total: number
  }
  recurso_cta_click: {
    destino: string
  }
}

export function trackEvent<E extends AnalyticsEventName>(
  eventName: E,
  props: E extends keyof EventProps ? EventProps[E] : never
): void {
  track(eventName, props)
}
