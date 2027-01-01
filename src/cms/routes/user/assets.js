// ==================================================
// NEXO USER
// ASSETS ROUTES
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import fs from 'fs/promises'

import path from 'path'

import crypto from 'crypto'

import multer from 'multer'

import {
  getAuthenticatedUser,
  resolveUserClient,
  sendAuthenticationError,
  sendClientNotFoundError,
} from './helpers.js'

import {
  readClientConfig,
  writeClientConfig,
} from '../../config/index.js'

import {
  imageExists,
  removeClientImage,
} from '../../assets/images.js'

import {
  iconExists,
  removeClientIcon,
} from '../../assets/icons.js'

import {
  mediaExists,
  removeClientMedia,
} from '../../assets/media.js'

// ==================================================
// CONSTANTS
// ==================================================

const ASSET_TYPES = {
  images: {
    directory: 'images',
    configKey: 'images',
    publicDirectory: 'images',
    type: 'image',
  },

  icons: {
    directory: 'icons',
    configKey: 'icons',
    publicDirectory: 'icons',
    type: 'icon',
  },

  media: {
    directory: 'midias',
    configKey: 'media',
    publicDirectory: 'midias',
    type: 'media',
  },
}

const MAX_FILE_SIZE = 100 * 1024 * 1024

const MAX_NAME_LENGTH = 80

// ==================================================
// MULTER
// ==================================================

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
})

// ==================================================
// HELPERS
// ==================================================

function getAssetType(type) {
  if (typeof type !== 'string' || !type.trim()) {
    return null
  }

  return ASSET_TYPES[type.trim()] || null
}

// ==================================================
// NORMALIZE NAME
// ==================================================

function normalizeAssetName(name) {
  if (typeof name !== 'string') {
    throw new Error('O nome do asset é obrigatório.')
  }

  const normalized = name.trim()

  if (!normalized) {
    throw new Error('O nome do asset é obrigatório.')
  }

  if (normalized.length > MAX_NAME_LENGTH) {
    throw new Error(
      `O nome do asset não pode ter mais de ${MAX_NAME_LENGTH} caracteres.`
    )
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(normalized)) {
    throw new Error(
      'O nome do asset pode conter apenas letras, números, hífen e sublinhado.'
    )
  }

  return normalized
}

// ==================================================
// DIRECTORY
// ==================================================

function resolveAssetDirectory(clientRoot, assetType) {
  return path.join(
    clientRoot,
    'constant',
    assetType.directory
  )
}

// ==================================================
// PHYSICAL FILENAME
// ==================================================
//
// O nome físico do arquivo é derivado diretamente
// do nome lógico do asset.
//
// Exemplo:
//
// name: instagram
// arquivo enviado: qualquer-coisa.svg
//
// resultado:
//
// instagram.svg
//
// Isso faz com que o nome do asset determine
// diretamente a URL pública do arquivo.
//

function generatePhysicalFilename(name, originalFilename) {
  const extension = path
    .extname(originalFilename || '')
    .toLowerCase()

  if (!extension) {
    throw new Error(
      'O arquivo enviado não possui uma extensão válida.'
    )
  }

  return `${name}${extension}`
}

// ==================================================
// TEMPORARY FILENAME
// ==================================================
//
// Arquivos temporários são usados durante o replace
// para permitir rollback seguro caso a gravação da
// configuração falhe.
//

function generateTemporaryFilename(finalFilename) {
  const extension = path
    .extname(finalFilename || '')
    .toLowerCase()

  const token = crypto.randomBytes(16).toString('hex')

  return `.nexo-${token}${extension}`
}

// ==================================================
// CONFIG
// ==================================================

function ensureAssetsConfig(config) {
  if (
    !config.assets ||
    typeof config.assets !== 'object' ||
    Array.isArray(config.assets)
  ) {
    config.assets = {}
  }

  if (
    !config.assets.images ||
    typeof config.assets.images !== 'object' ||
    Array.isArray(config.assets.images)
  ) {
    config.assets.images = {}
  }

  if (
    !config.assets.icons ||
    typeof config.assets.icons !== 'object' ||
    Array.isArray(config.assets.icons)
  ) {
    config.assets.icons = {}
  }

  if (
    !config.assets.media ||
    typeof config.assets.media !== 'object' ||
    Array.isArray(config.assets.media)
  ) {
    config.assets.media = {}
  }

  return config.assets
}

// ==================================================
// MIME
// ==================================================

function getMimeCategory(mime) {
  if (typeof mime !== 'string') {
    return null
  }

  if (mime.startsWith('image/')) {
    return 'image'
  }

  if (mime.startsWith('audio/')) {
    return 'audio'
  }

  if (mime.startsWith('video/')) {
    return 'video'
  }

  return null
}

function getExtension(filename) {
  return path.extname(filename || '').toLowerCase()
}

// ==================================================
// IMAGE VALIDATION
// ==================================================

function isAllowedImage(file) {
  const mime = file.mimetype

  const extension = getExtension(file.originalname)

  const allowedMimeTypes = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
    'image/bmp',
    'image/tiff',
  ])

  const allowedExtensions = new Set([
    '.jpg',
    '.jpeg',
    '.png',
    '.webp',
    '.gif',
    '.avif',
    '.bmp',
    '.tif',
    '.tiff',
  ])

  return (
    allowedMimeTypes.has(mime) &&
    allowedExtensions.has(extension)
  )
}

// ==================================================
// GIF VALIDATION
// ==================================================

function isValidGif(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 6) {
    return false
  }

  const signature = buffer.subarray(0, 6).toString('ascii')

  return signature === 'GIF87a' || signature === 'GIF89a'
}

// ==================================================
// SVG VALIDATION
// ==================================================

function validateSvgBuffer(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error(
      'O arquivo SVG está vazio ou é inválido.'
    )
  }

  const source = buffer.toString('utf8')

  if (!source.trim()) {
    throw new Error(
      'O arquivo SVG está vazio ou é inválido.'
    )
  }

  // ----------------------------------------------
  // INVALID UTF-8 / BINARY CONTENT
  // ----------------------------------------------

  if (source.includes('\uFFFD')) {
    throw new Error('O arquivo SVG contém dados inválidos.')
  }

  // ----------------------------------------------
  // SCRIPT
  // ----------------------------------------------

  if (/<\s*script\b/i.test(source)) {
    throw new Error(
      'O SVG contém conteúdo executável não permitido.'
    )
  }

  // ----------------------------------------------
  // FOREIGN OBJECT
  // ----------------------------------------------

  if (/<\s*foreignObject\b/i.test(source)) {
    throw new Error(
      'O SVG contém conteúdo HTML incorporado não permitido.'
    )
  }

  // ----------------------------------------------
  // EVENT HANDLERS
  // ----------------------------------------------

  if (/\bon[a-z]+\s*=/i.test(source)) {
    throw new Error(
      'O SVG contém eventos executáveis não permitidos.'
    )
  }

  // ----------------------------------------------
  // JAVASCRIPT URL
  // ----------------------------------------------

  if (/javascript\s*:/i.test(source)) {
    throw new Error(
      'O SVG contém uma referência JavaScript não permitida.'
    )
  }

  // ----------------------------------------------
  // DATA URL
  // ----------------------------------------------
  //
  // SVGs legítimos podem conter imagens raster
  // incorporadas diretamente no arquivo através
  // de data URLs.
  //
  // Permitidos:
  //
  // data:image/png;base64,...
  // data:image/jpeg;base64,...
  // data:image/gif;base64,...
  // data:image/webp;base64,...
  //
  // Não permitimos:
  //
  // data:image/svg+xml,...
  // data:text/html,...
  // data:application/...
  // ou qualquer outro tipo de data URL.
  //
  // Isso evita que um SVG incorporado seja usado
  // para introduzir outro documento SVG potencialmente
  // executável ou conteúdo HTML.
  //

  const dataUrlPattern =
    /(?:href|src|xlink:href)\s*=\s*["']\s*data:([^,"';\s]+)(?:;[^,"']*)?,/gi

  let dataUrlMatch

  while (
    (dataUrlMatch = dataUrlPattern.exec(source)) !== null
  ) {
    const mimeType = dataUrlMatch[1].toLowerCase()

    const allowedDataMimeTypes = new Set([
      'image/png',
      'image/jpeg',
      'image/gif',
      'image/webp',
    ])

    if (!allowedDataMimeTypes.has(mimeType)) {
      throw new Error(
        'O SVG contém uma referência data: não permitida.'
      )
    }

    const fullMatch = dataUrlMatch[0]

    if (!/;base64\s*,/i.test(fullMatch)) {
      throw new Error(
        'O SVG contém uma referência data: sem codificação Base64 permitida.'
      )
    }
  }

  // ----------------------------------------------
  // EXTERNAL URL
  // ----------------------------------------------

  if (
    /(?:href|src|xlink:href)\s*=\s*["']\s*(?:https?:|\/\/)/i.test(
      source
    )
  ) {
    throw new Error(
      'O SVG contém uma referência externa não permitida.'
    )
  }

  // ----------------------------------------------
  // SVG ROOT
  // ----------------------------------------------

  if (
    !/<\s*svg\b/i.test(source) ||
    !/<\s*\/\s*svg\s*>/i.test(source)
  ) {
    throw new Error(
      'O arquivo enviado não contém uma estrutura SVG válida.'
    )
  }

  return true
}

// ==================================================
// ICON VALIDATION
// ==================================================

function isAllowedIcon(file) {
  const mime = file.mimetype

  const extension = getExtension(file.originalname)

  // ----------------------------------------------
  // SVG
  // ----------------------------------------------

  if (
    extension === '.svg' &&
    (mime === 'image/svg+xml' ||
      mime === 'text/xml' ||
      mime === 'application/xml')
  ) {
    validateSvgBuffer(file.buffer)

    return true
  }

  // ----------------------------------------------
  // GIF
  // ----------------------------------------------

  if (mime === 'image/gif' && extension === '.gif') {
    if (!isValidGif(file.buffer)) {
      throw new Error(
        'O arquivo GIF enviado não possui uma assinatura GIF válida.'
      )
    }

    return true
  }

  return false
}

// ==================================================
// MEDIA VALIDATION
// ==================================================

function isAllowedMedia(file) {
  const mime = file.mimetype

  const extension = getExtension(file.originalname)

  // ----------------------------------------------
  // AUDIO
  // ----------------------------------------------

  const allowedAudio = {
    '.mp3': new Set([
      'audio/mpeg',
      'audio/mp3',
      'audio/x-mpeg',
      'application/octet-stream',
    ]),

    '.wav': new Set([
      'audio/wav',
      'audio/x-wav',
      'audio/wave',
      'audio/x-pn-wav',
      'application/octet-stream',
    ]),

    '.ogg': new Set(['audio/ogg', 'application/ogg']),

    '.oga': new Set(['audio/ogg', 'application/ogg']),

    '.webm': new Set(['audio/webm', 'video/webm']),

    '.m4a': new Set([
      'audio/mp4',
      'audio/x-m4a',
      'audio/m4a',
      'application/mp4',
    ]),
  }

  const audioMimeTypes = allowedAudio[extension]

  if (audioMimeTypes && audioMimeTypes.has(mime)) {
    return true
  }

  // ----------------------------------------------
  // VIDEO
  // ----------------------------------------------

  const allowedVideo = {
    '.mp4': new Set(['video/mp4', 'application/mp4']),

    '.webm': new Set(['video/webm']),

    '.ogv': new Set(['video/ogg', 'application/ogg']),

    '.mov': new Set(['video/quicktime']),

    '.avi': new Set(['video/x-msvideo', 'video/avi']),

    '.mkv': new Set(['video/x-matroska', 'video/matroska']),
  }

  const videoMimeTypes = allowedVideo[extension]

  if (videoMimeTypes && videoMimeTypes.has(mime)) {
    return true
  }

  return false
}

// ==================================================
// FILE VALIDATION
// ==================================================

function validateAssetFile(type, file) {
  if (!file) {
    throw new Error('Nenhum arquivo foi enviado.')
  }

  if (
    !Buffer.isBuffer(file.buffer) ||
    file.buffer.length === 0
  ) {
    throw new Error(
      'O arquivo enviado está vazio ou é inválido.'
    )
  }

  if (type === 'images') {
    if (!isAllowedImage(file)) {
      throw new Error('Formato de imagem não permitido.')
    }

    return
  }

  if (type === 'icons') {
    if (!isAllowedIcon(file)) {
      throw new Error(
        'Formato de ícone não permitido. Use SVG ou GIF.'
      )
    }

    return
  }

  if (type === 'media') {
    if (!isAllowedMedia(file)) {
      throw new Error(
        'Formato de mídia não permitido. Use MP3, WAV, OGG, OGA, WEBM, M4A, MP4, OGV, MOV, AVI ou MKV.'
      )
    }

    return
  }

  throw new Error('Tipo de asset inválido.')
}

// ==================================================
// ASSET RECORD
// ==================================================

function createAssetRecord({
  file,
  physicalFilename,
  type,
}) {
  const mime = file.mimetype || 'application/octet-stream'

  const category = getMimeCategory(mime)

  return {
    src: physicalFilename,

    mime,

    type:
      type === 'media'
        ? category
        : type === 'icons'
          ? 'icon'
          : 'image',

    size: file.size,
  }
}

// ==================================================
// PUBLIC URL
// ==================================================

function getPublicAssetUrl({
  username,
  assetType,
  record,
}) {
  if (
    !record ||
    typeof record.src !== 'string' ||
    !record.src.trim()
  ) {
    return ''
  }

  const encodedUsername = encodeURIComponent(username)

  const encodedFilename = encodeURIComponent(record.src)

  return (
    `/@${encodedUsername}` +
    `/constant/${assetType.publicDirectory}` +
    `/${encodedFilename}`
  )
}

// ==================================================
// SERIALIZE
// ==================================================

function serializeAsset({
  name,
  record,
  username,
  assetType,
}) {
  return {
    name,

    ...record,

    url: getPublicAssetUrl({
      username,
      assetType,
      record,
    }),
  }
}

function getAssetList({ config, assetType, username }) {
  const assets = ensureAssetsConfig(config)

  return Object.entries(assets[assetType.configKey]).map(
    ([name, record]) =>
      serializeAsset({
        name,
        record,
        username,
        assetType,
      })
  )
}

// ==================================================
// FILE SYSTEM
// ==================================================

async function saveAssetFile({
  clientRoot,
  assetType,
  filename,
  buffer,
}) {
  const directory = resolveAssetDirectory(
    clientRoot,
    assetType
  )

  await fs.mkdir(directory, {
    recursive: true,
  })

  const filePath = path.join(directory, filename)

  await fs.writeFile(filePath, buffer)

  return filePath
}

// ==================================================
// FILE EXISTS
// ==================================================

async function physicalAssetExists({
  clientRoot,
  assetType,
  filename,
}) {
  if (typeof filename !== 'string' || !filename.trim()) {
    return false
  }

  const directory = resolveAssetDirectory(
    clientRoot,
    assetType
  )

  const filePath = path.join(directory, filename)

  try {
    const stats = await fs.stat(filePath)

    return stats.isFile()
  } catch {
    return false
  }
}

// ==================================================
// DELETE PHYSICAL ASSET
// ==================================================

async function deletePhysicalAsset({
  clientRoot,
  type,
  filename,
}) {
  if (type === 'images') {
    if (await imageExists(clientRoot, filename)) {
      await removeClientImage(clientRoot, filename)
    }

    return
  }

  if (type === 'icons') {
    if (await iconExists(clientRoot, filename)) {
      await removeClientIcon(clientRoot, filename)
    }

    return
  }

  if (type === 'media') {
    if (await mediaExists(clientRoot, filename)) {
      await removeClientMedia(clientRoot, filename)
    }

    return
  }

  throw new Error('Tipo de asset inválido.')
}

// ==================================================
// UPLOAD ERROR
// ==================================================

function getUploadErrorMessage(error) {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return 'O arquivo excede o limite máximo de 100 MB.'
    }

    if (error.code === 'LIMIT_FILE_COUNT') {
      return 'Apenas um arquivo pode ser enviado por vez.'
    }

    if (error.code === 'LIMIT_UNEXPECTED_FILE') {
      return 'Campo de arquivo inválido.'
    }

    return 'Não foi possível processar o upload.'
  }

  return null
}

// ==================================================
// UPLOAD MIDDLEWARE
// ==================================================

function handleUpload(req, res, next) {
  upload.single('file')(req, res, (error) => {
    if (error) {
      const message = getUploadErrorMessage(error)

      if (message) {
        return res.status(400).json({
          error: message,
        })
      }

      console.error('[USER ASSETS UPLOAD]', error)

      return res.status(400).json({
        error: 'Não foi possível processar o upload.',
      })
    }

    next()
  })
}

// ==================================================
// ERRORS
// ==================================================

function sendAssetError(res, error) {
  const message =
    error instanceof Error
      ? error.message
      : 'Não foi possível processar o asset.'

  return res.status(400).json({
    error: message,
  })
}

function sendInvalidAssetType(res) {
  return res.status(400).json({
    error:
      'Tipo de asset inválido. Use images, icons ou media.',
  })
}

// ==================================================
// ROUTES
// ==================================================

export function registerAssetsRoutes(app, clientRoot) {
  // ==================================================
  // LIST
  // ==================================================

  app.get('/api/user/assets/:type', async (req, res) => {
    try {
      const assetType = getAssetType(req.params.type)

      if (!assetType) {
        return sendInvalidAssetType(res)
      }

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      let userClientRoot

      try {
        userClientRoot = resolveUserClient(
          clientRoot,
          auth.user
        )
      } catch (error) {
        return sendClientNotFoundError(res, error)
      }

      const config = await readClientConfig(userClientRoot)

      return res.json({
        type: req.params.type,

        assets: getAssetList({
          config,
          assetType,
          username: auth.user.username,
        }),
      })
    } catch (error) {
      console.error('[USER ASSETS LIST]', error)

      return res.status(500).json({
        error: 'Não foi possível listar os assets.',
      })
    }
  })

  // ==================================================
  // CREATE
  // ==================================================

  app.post(
    '/api/user/assets/:type',
    handleUpload,
    async (req, res) => {
      try {
        const type = req.params.type

        const assetType = getAssetType(type)

        if (!assetType) {
          return sendInvalidAssetType(res)
        }

        const auth = await getAuthenticatedUser(req)

        if (!auth.authenticated || !auth.user) {
          return sendAuthenticationError(res)
        }

        let userClientRoot

        try {
          userClientRoot = resolveUserClient(
            clientRoot,
            auth.user
          )
        } catch (error) {
          return sendClientNotFoundError(res, error)
        }

        const name = normalizeAssetName(req.body?.name)

        validateAssetFile(type, req.file)

        const config =
          await readClientConfig(userClientRoot)

        const configClone = structuredClone(config)

        const assets = ensureAssetsConfig(configClone)

        if (assets[assetType.configKey][name]) {
          return res.status(409).json({
            error: 'Já existe um asset com esse nome.',
          })
        }

        // --------------------------------------------
        // DETERMINISTIC FILENAME
        // --------------------------------------------
        //
        // O nome do asset determina o nome físico.
        //
        // Exemplo:
        //
        // name = instagram
        // original = qualquer-arquivo.svg
        //
        // => instagram.svg
        //

        const physicalFilename = generatePhysicalFilename(
          name,
          req.file.originalname
        )

        // --------------------------------------------
        // PREVENT PHYSICAL COLLISION
        // --------------------------------------------

        if (
          await physicalAssetExists({
            clientRoot: userClientRoot,
            assetType,
            filename: physicalFilename,
          })
        ) {
          return res.status(409).json({
            error:
              'Já existe um arquivo físico com esse nome.',
          })
        }

        // --------------------------------------------
        // SAVE PHYSICAL FILE
        // --------------------------------------------

        await saveAssetFile({
          clientRoot: userClientRoot,

          assetType,

          filename: physicalFilename,

          buffer: req.file.buffer,
        })

        // --------------------------------------------
        // UPDATE CONFIG
        // --------------------------------------------

        assets[assetType.configKey][name] =
          createAssetRecord({
            file: req.file,

            physicalFilename,

            type,
          })

        try {
          await writeClientConfig(
            userClientRoot,
            configClone
          )
        } catch (error) {
          await deletePhysicalAsset({
            clientRoot: userClientRoot,

            type,

            filename: physicalFilename,
          }).catch(() => {})

          throw error
        }

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        return res.status(201).json({
          asset: serializeAsset({
            name,

            record: assets[assetType.configKey][name],

            username: auth.user.username,

            assetType,
          }),
        })
      } catch (error) {
        console.error('[USER ASSETS CREATE]', error)

        return sendAssetError(res, error)
      }
    }
  )

  // ==================================================
  // REPLACE
  // ==================================================

  app.put(
    '/api/user/assets/:type/:name',
    handleUpload,
    async (req, res) => {
      try {
        const type = req.params.type

        const assetType = getAssetType(type)

        if (!assetType) {
          return sendInvalidAssetType(res)
        }

        const auth = await getAuthenticatedUser(req)

        if (!auth.authenticated || !auth.user) {
          return sendAuthenticationError(res)
        }

        let userClientRoot

        try {
          userClientRoot = resolveUserClient(
            clientRoot,
            auth.user
          )
        } catch (error) {
          return sendClientNotFoundError(res, error)
        }

        const name = normalizeAssetName(req.params.name)

        validateAssetFile(type, req.file)

        const config =
          await readClientConfig(userClientRoot)

        const configClone = structuredClone(config)

        const assets = ensureAssetsConfig(configClone)

        const current = assets[assetType.configKey][name]

        if (!current) {
          return res.status(404).json({
            error: 'Asset não encontrado.',
          })
        }

        const oldFilename = current.src

        // --------------------------------------------
        // NEW DETERMINISTIC FILENAME
        // --------------------------------------------

        const physicalFilename = generatePhysicalFilename(
          name,
          req.file.originalname
        )

        // --------------------------------------------
        // TEMPORARY FILE
        // --------------------------------------------
        //
        // O novo arquivo é inicialmente salvo com
        // um nome temporário para que o arquivo atual
        // possa ser preservado durante o processo.
        //

        const temporaryFilename = generateTemporaryFilename(
          physicalFilename
        )

        await saveAssetFile({
          clientRoot: userClientRoot,

          assetType,

          filename: temporaryFilename,

          buffer: req.file.buffer,
        })

        const directory = resolveAssetDirectory(
          userClientRoot,
          assetType
        )

        const temporaryPath = path.join(
          directory,
          temporaryFilename
        )

        const finalPath = path.join(
          directory,
          physicalFilename
        )

        const oldPath =
          typeof oldFilename === 'string' &&
          oldFilename.trim()
            ? path.join(directory, oldFilename)
            : null

        let backupFilename = null

        let backupPath = null

        let finalInstalled = false

        try {
          // ------------------------------------------
          // SAME PHYSICAL FILENAME
          // ------------------------------------------
          //
          // Exemplo:
          //
          // logo.png -> logo.png
          //
          // O arquivo antigo precisa ser movido para
          // backup antes que o novo seja instalado.
          //

          if (oldFilename === physicalFilename) {
            backupFilename = `.nexo-backup-${crypto
              .randomBytes(16)
              .toString('hex')}${getExtension(
              physicalFilename
            )}`

            backupPath = path.join(
              directory,
              backupFilename
            )

            if (oldPath) {
              try {
                await fs.rename(oldPath, backupPath)
              } catch (error) {
                if (error.code !== 'ENOENT') {
                  throw error
                }

                backupPath = null

                backupFilename = null
              }
            }

            await fs.rename(temporaryPath, finalPath)

            finalInstalled = true
          } else {
            // ----------------------------------------
            // DIFFERENT PHYSICAL FILENAME
            // ----------------------------------------
            //
            // Exemplo:
            //
            // logo.png -> logo.webp
            //
            // O arquivo antigo continua intacto até
            // a nova configuração ser gravada.
            //

            const finalExists = await physicalAssetExists({
              clientRoot: userClientRoot,

              assetType,

              filename: physicalFilename,
            })

            if (finalExists) {
              throw new Error(
                'Já existe um arquivo físico com o novo nome do asset.'
              )
            }

            await fs.rename(temporaryPath, finalPath)

            finalInstalled = true
          }

          // ------------------------------------------
          // UPDATE CONFIG
          // ------------------------------------------

          assets[assetType.configKey][name] =
            createAssetRecord({
              file: req.file,

              physicalFilename,

              type,
            })

          await writeClientConfig(
            userClientRoot,
            configClone
          )
        } catch (error) {
          // ------------------------------------------
          // ROLLBACK CONFIG / FILE
          // ------------------------------------------

          await fs.unlink(temporaryPath).catch(() => {})

          if (finalInstalled) {
            await fs.unlink(finalPath).catch(() => {})
          }

          // ------------------------------------------
          // RESTORE OLD FILE
          // ------------------------------------------

          if (backupPath && oldPath) {
            await fs
              .rename(backupPath, oldPath)
              .catch(() => {})
          }

          throw error
        }

        // --------------------------------------------
        // REMOVE BACKUP
        // --------------------------------------------

        if (backupPath) {
          await fs.unlink(backupPath).catch(() => {})
        }

        // --------------------------------------------
        // REMOVE OLD FILE
        // --------------------------------------------

        if (
          typeof oldFilename === 'string' &&
          oldFilename.trim() &&
          oldFilename !== physicalFilename
        ) {
          await deletePhysicalAsset({
            clientRoot: userClientRoot,

            type,

            filename: oldFilename,
          }).catch((error) => {
            console.error(
              '[USER ASSETS OLD FILE DELETE]',
              error
            )
          })
        }

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        return res.json({
          asset: serializeAsset({
            name,

            record: assets[assetType.configKey][name],

            username: auth.user.username,

            assetType,
          }),
        })
      } catch (error) {
        console.error('[USER ASSETS REPLACE]', error)

        return sendAssetError(res, error)
      }
    }
  )

  // ==================================================
  // DELETE
  // ==================================================

  app.delete(
    '/api/user/assets/:type/:name',
    async (req, res) => {
      try {
        const type = req.params.type

        const assetType = getAssetType(type)

        if (!assetType) {
          return sendInvalidAssetType(res)
        }

        const auth = await getAuthenticatedUser(req)

        if (!auth.authenticated || !auth.user) {
          return sendAuthenticationError(res)
        }

        let userClientRoot

        try {
          userClientRoot = resolveUserClient(
            clientRoot,
            auth.user
          )
        } catch (error) {
          return sendClientNotFoundError(res, error)
        }

        const name = normalizeAssetName(req.params.name)

        const config =
          await readClientConfig(userClientRoot)

        const configClone = structuredClone(config)

        const assets = ensureAssetsConfig(configClone)

        const current = assets[assetType.configKey][name]

        if (!current) {
          return res.status(404).json({
            error: 'Asset não encontrado.',
          })
        }

        const filename = current.src

        // --------------------------------------------
        // REMOVE FROM CONFIG FIRST
        // --------------------------------------------

        delete assets[assetType.configKey][name]

        await writeClientConfig(userClientRoot, configClone)

        // --------------------------------------------
        // REMOVE PHYSICAL FILE
        // --------------------------------------------

        try {
          await deletePhysicalAsset({
            clientRoot: userClientRoot,

            type,

            filename,
          })
        } catch (error) {
          console.error(
            '[USER ASSETS PHYSICAL DELETE]',
            error
          )
        }

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        return res.json({
          name,
        })
      } catch (error) {
        console.error('[USER ASSETS DELETE]', error)

        return sendAssetError(res, error)
      }
    }
  )
}
