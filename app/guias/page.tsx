import Link from 'next/link'
import { GUIAS } from '@/lib/guias'
import { SITE_URL } from '@/lib/siteConfig'
import JsonLd, { collectionPageSchema, breadcrumbList } from '@/components/JsonLd'

export const metadata = {
  title: 'Guías del Asador | CalculAsado',
  description:
    'Consejos prácticos para no fallarle al fuego ni a los invitados: primer asado, errores comunes, cortes, checklist y diccionario parrillero.',
}

export default function GuiasPage() {
  const jsonLd = [
    collectionPageSchema({
      name: 'Guías del Asador',
      description:
        'Consejos prácticos para no fallarle al fuego ni a los invitados.',
      slug: '/guias',
      items: GUIAS.map((g) => ({
        name: g.titulo,
        url: `${SITE_URL}/guias/${g.slug}`,
      })),
    }),
    breadcrumbList([
      { name: 'Inicio', slug: '/' },
      { name: 'Guías del Asador' },
    ]),
  ]

  return (
    <>
      <JsonLd data={jsonLd} />
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">Guías del Asador</h1>
      <p className="mt-2 text-gray-600">
        Consejos prácticos para no fallarle al fuego ni a los invitados.
      </p>

      <ul className="mt-8 space-y-4">
        {GUIAS.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/guias/${g.slug}`}
              className="block rounded-lg border border-gray-200 bg-white p-5 shadow-sm hover:border-red-200 hover:bg-red-50"
            >
              <h2 className="text-lg font-semibold text-red-700">{g.titulo}</h2>
              <p className="mt-2 text-sm text-gray-600">{g.descripcion}</p>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-center text-sm text-gray-500">
        También podés{' '}
        <Link href="/" className="text-red-600 hover:underline">
          hacer las cuentas
        </Link>
        , mirar el{' '}
        <Link href="/carnicerias" className="text-red-600 hover:underline">
          Carni-radar
        </Link>{' '}
        o resolver las{' '}
        <Link href="/sobras" className="text-red-600 hover:underline">
          sobras
        </Link>
        .
      </p>
    </div>
    </>
  )
}
