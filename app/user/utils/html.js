// ==================================================
// NEXO USER
// HTML UTILITIES
// ==================================================

// ==================================================
// ESCAPE HTML
// ==================================================

export function escapeHtml(value) {
  if (value === null || value === undefined) {
    return ''
  }

  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

// ==================================================
// HTML
// ==================================================

export function html(strings, ...values) {
  return strings.reduce((result, string, index) => {
    const value = values[index]

    return (
      result +
      string +
      (value === undefined || value === null
        ? ''
        : escapeHtml(value))
    )
  }, '')
}

// ==================================================
// RAW HTML
// ==================================================

export function rawHtml(value) {
  return value === null || value === undefined
    ? ''
    : String(value)
}

// ==================================================
// ATTRIBUTE
// ==================================================

export function htmlAttribute(value) {
  return escapeHtml(value)
}

// ==================================================
// CLASS NAME
// ==================================================

export function classNames(...values) {
  return values
    .flat(Infinity)
    .filter(
      (value) => typeof value === 'string' && value.trim()
    )
    .map((value) => value.trim())
    .join(' ')
}
