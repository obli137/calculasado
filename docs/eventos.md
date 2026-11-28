# Eventos de Analytics - CalculAsado

Este documento describe los eventos personalizados implementados con `@vercel/analytics` para medir el uso de CalculAsado.

> **Nota sobre el plan de Vercel:** Los eventos personalizados (`track()`) se envían en todos los planes, pero la visualización y el análisis detallado de estos eventos en el dashboard de Vercel Analytics puede requerir un plan Pro o superior. Consultá la [página de precios de Vercel](https://vercel.com/pricing) para los detalles actuales. Las page views básicas están disponibles en el plan Hobby.

## Implementación

Todos los eventos se definen en `lib/analytics.ts` usando un helper tipado `trackEvent()` que garantiza consistencia en los nombres y propiedades.

---

## Eventos

### `calcular_asado`

**Cuándo se dispara:** Cuando el usuario hace clic en "Hacer las cuentas" en la calculadora principal y el cálculo se completa.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `total_invitados` | number | Cantidad total de invitados (hombres + mujeres + niños) |
| `hombres` | number | Cantidad de hombres |
| `mujeres` | number | Cantidad de mujeres |
| `ninos` | number | Cantidad de niños |
| `modalidad` | `'al_pan'` \| `'al_plato'` | Tipo de asado seleccionado |

**Componente:** `components/AsadoForm.tsx`

---

### `compartir_whatsapp`

**Cuándo se dispara:** Cuando el usuario hace clic en "Avisar por WhatsApp" para compartir el resultado del cálculo.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `total_invitados` | number | Cantidad total de invitados |
| `modalidad` | `'al_pan'` \| `'al_plato'` | Tipo de asado calculado |

**Componente:** `components/AsadoForm.tsx`

---

### `carnicerias_buscar`

**Cuándo se dispara:** Cuando se completa una búsqueda de carnicerías cercanas (ya sea automática al cargar o al mover el mapa).

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `tiene_resultados` | boolean | Si la búsqueda encontró carnicerías |
| `cantidad_resultados` | number | Número de carnicerías encontradas |

**Componente:** `components/CarniceriasMap.tsx`

---

### `carnicerias_seleccionar`

**Cuándo se dispara:** Cuando el usuario hace clic en un marcador de carnicería en el mapa o en la lista de resultados.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `tiene_rating` | boolean | Si la carnicería tiene calificación de Google |

**Componente:** `components/CarniceriasMap.tsx`

---

### `sobras_calcular`

**Cuándo se dispara:** Cuando el usuario hace clic en "Resolver el destino de las sobras" y el cálculo se completa.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `kg_rango` | `'minimo'` \| `'poco'` \| `'moderado'` \| `'mucho'` | Rango de cantidad de sobras (< 0.25kg, < 0.75kg, < 1.5kg, >= 1.5kg) |
| `tipo_sobra` | string | Tipo de sobra seleccionado ('vaca', 'cerdo', 'pollo', 'mixto', 'embutido', 'todos') |

**Componente:** `components/SobrasClient.tsx`

---

### `guia_ver`

**Cuándo se dispara:** Cuando el usuario accede a una página de guía individual.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `slug` | string | Identificador de la guía (ej: 'mi-primer-asado', 'checklist-previa-al-asado') |

**Componente:** `components/GuiaViewTracker.tsx` (usado en `components/GuiaArticle.tsx`)

---

### `checklist_completar`

**Cuándo se dispara:** Cuando el usuario completa todos los ítems del checklist previo al asado.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `items_completados` | number | Cantidad de ítems marcados (igual a total cuando se dispara) |
| `items_total` | number | Cantidad total de ítems en el checklist |

**Componente:** `components/ChecklistInteractive.tsx`

---

### `recurso_cta_click`

**Cuándo se dispara:** Cuando el usuario hace clic en uno de los recursos/CTAs que aparecen después del resultado del cálculo.

**Propiedades:**

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `destino` | string | Ruta del recurso (ej: '/guias', '/sobras', '/guias/checklist-previa-al-asado') |

**Componente:** `components/MasRecursos.tsx`

---

## Privacidad

Los eventos **no envían datos personales**:
- No se envían coordenadas geográficas
- No se envían direcciones ni teléfonos
- No se envía texto libre ingresado por el usuario
- Solo se envían datos agregados y categóricos

## Verificación

Para verificar que los eventos se envían correctamente:

1. Abrí las DevTools del navegador (F12)
2. Andá a la pestaña Network
3. Filtrá por `vitals.vercel-analytics.com`
4. Realizá las acciones y verificá que se envíen los requests con los eventos

En el dashboard de Vercel Analytics (si tu plan lo soporta), los eventos aparecen en la sección "Custom Events".
