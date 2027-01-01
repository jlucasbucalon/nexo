import test from 'node:test'
import assert from 'node:assert/strict'

import { normalizeAvailableBackgroundModels } from './background.js'

test('normalizes the category-grouped model API response', () => {
  const models = normalizeAvailableBackgroundModels({
    background: {
      color: {
        category: 'background',
        model: 'color',
        component: 'background-color',
        title: 'Cor de Fundo',
        appearance: { light: { '--bg-color': '#ffffff' } },
      },
      map: {
        category: 'background',
        model: 'map',
        component: 'background-map',
        title: 'Mapa',
        description: 'Textura cartográfica',
        appearance: { light: { '--bg-color': '#eacb9a' } },
      },
      unexpected: {
        category: 'effect',
        model: 'particles',
        component: 'effect-particles',
        title: 'Partículas',
      },
    },
  })

  assert.deepEqual(
    models.map(({ component, title }) => ({ component, title })),
    [
      { component: 'background-color', title: 'Cor de Fundo' },
      { component: 'background-map', title: 'Mapa' },
    ]
  )
  assert.equal(models[1].description, 'Textura cartográfica')
})

test('supports the legacy flat model response', () => {
  const models = normalizeAvailableBackgroundModels([
    {
      component: 'background-color',
      title: 'Cor',
    },
  ])

  assert.equal(models.length, 1)
  assert.equal(models[0].component, 'background-color')
})
