import crypto from 'crypto'

// ==================================================
// PASSWORD
// ==================================================

// --------------------------------------------------
// CONFIG
// --------------------------------------------------

const SALT_LENGTH = 16
const KEY_LENGTH = 64
const ITERATIONS = 310000
const DIGEST = 'sha512'

// ==================================================
// HASH PASSWORD
// ==================================================

export function hashPassword(password) {
  // ----------------------------------------------
  // TYPE
  // ----------------------------------------------

  if (typeof password !== 'string') {
    throw new Error('A senha deve ser um texto.')
  }

  // ----------------------------------------------
  // EMPTY
  // ----------------------------------------------

  if (!password.trim()) {
    throw new Error('A senha é obrigatória.')
  }

  // ----------------------------------------------
  // MINIMUM LENGTH
  // ----------------------------------------------

  if (password.length < 8) {
    throw new Error(
      'A senha deve ter pelo menos 8 caracteres.'
    )
  }

  // ----------------------------------------------
  // SALT
  // ----------------------------------------------

  const salt = crypto.randomBytes(SALT_LENGTH)

  // ----------------------------------------------
  // DERIVE KEY
  // ----------------------------------------------

  const hash = crypto.pbkdf2Sync(
    password,
    salt,
    ITERATIONS,
    KEY_LENGTH,
    DIGEST
  )

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return [
    'pbkdf2',
    DIGEST,
    ITERATIONS,
    salt.toString('hex'),
    hash.toString('hex'),
  ].join('$')
}

// ==================================================
// VERIFY PASSWORD
// ==================================================

export function verifyPassword(password, storedHash) {
  // ----------------------------------------------
  // TYPE PASSWORD
  // ----------------------------------------------

  if (typeof password !== 'string') {
    return false
  }

  // ----------------------------------------------
  // TYPE HASH
  // ----------------------------------------------

  if (
    typeof storedHash !== 'string' ||
    !storedHash.trim()
  ) {
    return false
  }

  // ----------------------------------------------
  // PARSE
  // ----------------------------------------------

  const parts = storedHash.split('$')

  if (parts.length !== 5) {
    return false
  }

  const [
    algorithm,
    digest,
    iterationsString,
    saltHex,
    hashHex,
  ] = parts

  // ----------------------------------------------
  // ALGORITHM
  // ----------------------------------------------

  if (algorithm !== 'pbkdf2') {
    return false
  }

  // ----------------------------------------------
  // DIGEST
  // ----------------------------------------------

  if (digest !== DIGEST) {
    return false
  }

  // ----------------------------------------------
  // ITERATIONS
  // ----------------------------------------------

  const iterations = Number(iterationsString)

  if (!Number.isInteger(iterations) || iterations <= 0) {
    return false
  }

  // ----------------------------------------------
  // HEX VALIDATION
  // ----------------------------------------------

  if (
    !/^[a-f0-9]+$/i.test(saltHex) ||
    !/^[a-f0-9]+$/i.test(hashHex)
  ) {
    return false
  }

  // ----------------------------------------------
  // BUFFERS
  // ----------------------------------------------

  let salt
  let originalHash

  try {
    salt = Buffer.from(saltHex, 'hex')

    originalHash = Buffer.from(hashHex, 'hex')
  } catch {
    return false
  }

  // ----------------------------------------------
  // DERIVE KEY
  // ----------------------------------------------

  const calculatedHash = crypto.pbkdf2Sync(
    password,
    salt,
    iterations,
    originalHash.length,
    digest
  )

  // ----------------------------------------------
  // COMPARE
  // ----------------------------------------------

  if (calculatedHash.length !== originalHash.length) {
    return false
  }

  return crypto.timingSafeEqual(
    calculatedHash,
    originalHash
  )
}
