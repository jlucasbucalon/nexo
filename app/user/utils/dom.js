// ==================================================
// NEXO USER
// DOM UTILITIES
// ==================================================

// ==================================================
// GET ELEMENT
// ==================================================

export function getElement(selector, parent = document) {
  if (typeof selector !== 'string' || !selector.trim()) {
    throw new Error('O seletor do elemento é obrigatório.')
  }

  const element = parent.querySelector(selector)

  if (!element) {
    throw new Error(`Elemento não encontrado: ${selector}`)
  }

  return element
}

// ==================================================
// QUERY ALL
// ==================================================

export function getElements(selector, parent = document) {
  if (typeof selector !== 'string' || !selector.trim()) {
    throw new Error(
      'O seletor dos elementos é obrigatório.'
    )
  }

  return Array.from(parent.querySelectorAll(selector))
}

// ==================================================
// SET HTML
// ==================================================

export function setHtml(element, content) {
  if (!element) {
    throw new Error('O elemento é obrigatório.')
  }

  element.innerHTML = content ?? ''

  return element
}

// ==================================================
// CREATE ELEMENT
// ==================================================

export function createElement(tagName, options = {}) {
  if (typeof tagName !== 'string' || !tagName.trim()) {
    throw new Error('A tag do elemento é obrigatória.')
  }

  const element = document.createElement(tagName)

  if (options.className) {
    element.className = options.className
  }

  if (options.id) {
    element.id = options.id
  }

  if (options.text !== undefined) {
    element.textContent = options.text
  }

  if (options.html !== undefined) {
    element.innerHTML = options.html
  }

  if (
    options.attributes &&
    typeof options.attributes === 'object'
  ) {
    Object.entries(options.attributes).forEach(
      ([name, value]) => {
        if (value !== null && value !== undefined) {
          element.setAttribute(name, String(value))
        }
      }
    )
  }

  return element
}

// ==================================================
// CLEAR ELEMENT
// ==================================================

export function clearElement(element) {
  if (!element) {
    throw new Error('O elemento é obrigatório.')
  }

  element.innerHTML = ''

  return element
}

// ==================================================
// EVENT LISTENER
// ==================================================

export function on(element, event, handler, options) {
  if (!element) {
    throw new Error('O elemento é obrigatório.')
  }

  if (typeof event !== 'string' || !event.trim()) {
    throw new Error('O evento é obrigatório.')
  }

  if (typeof handler !== 'function') {
    throw new Error('O handler deve ser uma função.')
  }

  element.addEventListener(event, handler, options)

  return () => {
    element.removeEventListener(event, handler, options)
  }
}

// ==================================================
// TOGGLE CLASS
// ==================================================

export function toggleClass(element, className, force) {
  if (!element) {
    throw new Error('O elemento é obrigatório.')
  }

  if (typeof className !== 'string' || !className.trim()) {
    throw new Error('A classe é obrigatória.')
  }

  element.classList.toggle(className, force)

  return element
}

// ==================================================
// SHOW
// ==================================================

export function show(element) {
  if (!element) {
    throw new Error('O elemento é obrigatório.')
  }

  element.hidden = false

  return element
}

// ==================================================
// HIDE
// ==================================================

export function hide(element) {
  if (!element) {
    throw new Error('O elemento é obrigatório.')
  }

  element.hidden = true

  return element
}
