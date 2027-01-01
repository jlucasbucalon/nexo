import test from 'node:test'
import assert from 'node:assert/strict'

import { readAvailableModels } from './models.js'

test('includes available backgrounds with renderable component IDs', async () => {
  const models = await readAvailableModels()

  assert.equal(
    models.background.color.component,
    'background-color'
  )
  assert.equal(
    models.background.map.component,
    'background-map'
  )
  assert.equal(models.background.map.title, 'Mapa do Maroto')
  assert.match(models.background.map.description, /cartográfica/)
})
