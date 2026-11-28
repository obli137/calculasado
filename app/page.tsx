import type { Metadata } from 'next'
import AsadoForm from '@/components/AsadoForm'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
      <AsadoForm />
    </div>
  )
}
