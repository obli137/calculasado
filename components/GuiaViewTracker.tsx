'use client'

import { useEffect, useRef } from 'react'
import { trackEvent, AnalyticsEvents } from '@/lib/analytics'

export default function GuiaViewTracker({ slug }: { slug: string }) {
  const trackedRef = useRef(false)

  useEffect(() => {
    if (!trackedRef.current) {
      trackedRef.current = true
      trackEvent(AnalyticsEvents.GUIA_VER, { slug })
    }
  }, [slug])

  return null
}
