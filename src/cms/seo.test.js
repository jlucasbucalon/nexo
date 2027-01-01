import test from 'node:test'
import assert from 'node:assert/strict'

import { renderPublicMetadata } from './seo.js'

const template = `<!doctype html>
<html>
  <head>
    <title>Nexo</title>
    <meta name="description" content="Default" />
    <meta property="og:title" content="Nexo" />
    <meta property="og:description" content="Default" />
    <meta property="og:image" content="" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Nexo" />
    <meta name="twitter:description" content="Default" />
    <meta name="twitter:image" content="" />
    <link rel="canonical" href="" />
  </head>
</html>`

test('renders escaped profile metadata and an absolute canonical URL', () => {
  const html = renderPublicMetadata(
    template,
    {
      title: 'Ana & <amigos>',
      description: 'Links "seguros" & projetos',
      image: '/assets/capa.png',
      og: { url: 'https://nexo.example.com/' },
    },
    '/@ana'
  )

  assert.match(html, /<title>Ana &amp; &lt;amigos&gt;<\/title>/)
  assert.match(html, /content="Links &quot;seguros&quot; &amp; projetos"/)
  assert.match(html, /property="og:url" content="https:\/\/nexo\.example\.com\/@ana"/)
  assert.match(html, /property="og:image" content="https:\/\/nexo\.example\.com\/assets\/capa\.png"/)
  assert.match(html, /rel="canonical" href="https:\/\/nexo\.example\.com\/@ana"/)
})

test('does not emit unsafe URLs or a canonical URL for invalid metadata', () => {
  const html = renderPublicMetadata(
    template,
    {
      title: 'Perfil',
      image: 'javascript:alert(1)',
      og: { url: 'javascript:alert(1)' },
    },
    '/@perfil'
  )

  assert.doesNotMatch(html, /javascript:/i)
  assert.doesNotMatch(html, /property="og:url" content="https:/)
  assert.doesNotMatch(html, /rel="canonical" href="https:/)
  assert.match(html, /name="description" content="Conheça este perfil/)
})
