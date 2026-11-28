import GuiaArticle from '@/components/GuiaArticle'
import { DICCIONARIO_PARRILLERO } from '@/lib/humor'
import { definedTermSetSchema } from '@/components/JsonLd'

export const metadata = {
  title: 'Diccionario parrillero argentino | CalculAsado',
  description:
    'Qué significa vacío, a punto, jugoso, cuñado y otros términos del asado. Definiciones honestas, con humor seco y utilidad real.',
}

export default function DiccionarioGuiaPage() {
  const dictionaryJsonLd = definedTermSetSchema({
    name: 'Diccionario parrillero argentino',
    description:
      'Términos y definiciones del asado argentino: vacío, a punto, jugoso, cuñado y más.',
    slug: '/guias/diccionario-parrillero',
    terms: DICCIONARIO_PARRILLERO.map((entry) => ({
      term: entry.termino,
      definition: entry.definicion,
    })),
  })

  return (
    <GuiaArticle
      titulo="Diccionario parrillero"
      slug="diccionario-parrillero"
      extraJsonLd={[dictionaryJsonLd]}
    >
      <h1 className="text-3xl font-bold text-gray-900">Diccionario parrillero</h1>
      <p>
        Términos que todos usan y nadie define bien. Hasta ahora.
      </p>

      <dl className="space-y-6">
        {DICCIONARIO_PARRILLERO.map((entry) => (
          <div
            key={entry.termino}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
          >
            <dt className="text-lg font-semibold text-red-700">{entry.termino}</dt>
            <dd className="mt-2 leading-relaxed text-gray-700">{entry.definicion}</dd>
          </div>
        ))}
      </dl>
    </GuiaArticle>
  )
}
