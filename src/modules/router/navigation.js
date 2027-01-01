// --------------------------------------------------
// HANDLE NAVIGATION
// --------------------------------------------------

export function handleNavigation(resolveRoute) {
  // ----------------------------------------------
  // SMOOTH SCROLL
  // ----------------------------------------------

  function smoothScrollTo(target, duration = 800) {
    const start = window.scrollY

    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY

    const distance = targetPosition - start

    let startTime = null

    function animation(currentTime) {
      if (startTime === null) {
        startTime = currentTime
      }

      const elapsed = currentTime - startTime

      const progress = Math.min(elapsed / duration, 1)

      // ----------------------------------------
      // EASE IN OUT
      // ----------------------------------------

      const easing =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2

      window.scrollTo(0, start + distance * easing)

      if (progress < 1) {
        requestAnimationFrame(animation)
      }
    }

    requestAnimationFrame(animation)
  }

  // ----------------------------------------------
  // CLICK
  // ----------------------------------------------

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a')

    if (!link) {
      return
    }

    const href = link.getAttribute('href')

    if (!href) {
      return
    }

    // ------------------------------------------
    // READ NAVIGATION TYPE
    // ------------------------------------------

    const navigation = link.getAttribute('navigation')

    const isPage =
      link.hasAttribute('page') || navigation === 'page'

    const isMove =
      link.hasAttribute('move') || navigation === 'move'

    // ------------------------------------------
    // SPA PAGE
    // ------------------------------------------

    if (isPage) {
      event.preventDefault()

      console.log('[SPA] Navegação:', href)

      if (window.location.hash !== href) {
        window.location.hash = href
      } else {
        resolveRoute()
      }

      return
    }

    // ------------------------------------------
    // INTERNAL SCROLL
    // ------------------------------------------

    if (isMove) {
      event.preventDefault()

      const target = document.querySelector(href)

      if (!target) {
        console.warn(
          `[SPA] Alvo de scroll não encontrado: ${href}`
        )

        return
      }

      const duration = Number(link.dataset.duration) || 800

      smoothScrollTo(target, duration)

      return
    }
  })
}
