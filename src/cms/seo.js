function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function getText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeHttpUrl(value, base) {
  const text = getText(value)

  if (!text) {
    return ''
  }

  try {
    const url = base ? new URL(text, base) : new URL(text)

    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.href
      : ''
  } catch {
    return ''
  }
}

function upsertMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const matcher = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${escapedKey}["'])[^>]*>`,
    'i'
  )
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`

  if (matcher.test(html)) {
    return html.replace(matcher, tag)
  }

  return html.replace(/<\/head>/i, `  ${tag}\n  </head>`)
}

function upsertCanonical(html, href) {
  const matcher =
    /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/i
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`

  if (matcher.test(html)) {
    return html.replace(matcher, tag)
  }

  return html.replace(/<\/head>/i, `  ${tag}\n  </head>`)
}

export function renderPublicMetadata(template, metadata, profilePath) {
  if (typeof template !== 'string') {
    throw new TypeError('O template da página deve ser um texto.')
  }

  const meta =
    metadata && typeof metadata === 'object' && !Array.isArray(metadata)
      ? metadata
      : {}
  const openGraph =
    meta.og && typeof meta.og === 'object' && !Array.isArray(meta.og)
      ? meta.og
      : {}
  const twitter =
    meta.twitter &&
    typeof meta.twitter === 'object' &&
    !Array.isArray(meta.twitter)
      ? meta.twitter
      : {}

  const title = getText(meta.title) || 'Perfil personalizado no Nexo'
  const description =
    getText(meta.description) ||
    'Conheça este perfil e acesse seus links em um só lugar.'
  const configuredUrl = normalizeHttpUrl(openGraph.url)
  const canonicalUrl =
    configuredUrl && typeof profilePath === 'string'
      ? normalizeHttpUrl(profilePath, new URL(configuredUrl).origin)
      : ''
  const image = normalizeHttpUrl(
    openGraph.image || meta.image,
    canonicalUrl || undefined
  )

  let html = template.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`
  )

  html = upsertMeta(html, 'name', 'description', description)
  html = upsertMeta(html, 'property', 'og:title', title)
  html = upsertMeta(html, 'property', 'og:description', description)
  html = upsertMeta(
    html,
    'property',
    'og:type',
    getText(openGraph.type) || 'website'
  )
  html = upsertMeta(html, 'name', 'twitter:title', title)
  html = upsertMeta(html, 'name', 'twitter:description', description)
  html = upsertMeta(
    html,
    'name',
    'twitter:card',
    getText(twitter.card) || (image ? 'summary_large_image' : 'summary')
  )

  if (image) {
    html = upsertMeta(html, 'property', 'og:image', image)
    html = upsertMeta(html, 'name', 'twitter:image', image)
  }

  if (canonicalUrl) {
    html = upsertMeta(html, 'property', 'og:url', canonicalUrl)
    html = upsertCanonical(html, canonicalUrl)
  }

  const favicon = normalizeHttpUrl(meta.favicon || meta.fiveicon)

  if (favicon) {
    const escapedFavicon = escapeHtml(favicon)
    const matcher =
      /<link\b(?=[^>]*\brel\s*=\s*["']icon["'])[^>]*>/i

    if (matcher.test(html)) {
      html = html.replace(
        matcher,
        `<link rel="icon" href="${escapedFavicon}" />`
      )
    }
  }

  return html
}
