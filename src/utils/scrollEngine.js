const SELECTORS = [
  'main section:not(.cover) h2',
  'main section:not(.cover) .eyebrow',
  'main section:not(.cover) .art-heading > p',
  'main section:not(.cover) .art-heading > span',
  'main section:not(.cover) .text-center > span',
  'main section:not(.cover) .text-center > p',
  '#contact .grid > div:first-child > span',
  '#contact .grid > div:first-child > p',
  '.art-divider',
  '.about-layout',
  '.project-chapter',
  '.contact-details',
  '.scroll-reveal',
  '.chapter-image',
  '.mandala-mark',
  '.timeline article',
  'footer',
].join(', ')

const subscribers = new Set()

let engineState = {
  smoothY: 0,
  targetY: 0,
  velocity: 0,
  vh: 0,
  maxScroll: 0,
}

export function subscribeScroll(callback) {
  subscribers.add(callback)
  callback(engineState)
  return () => subscribers.delete(callback)
}

function getDocumentTop(el) {
  let top = 0
  let node = el
  while (node) {
    top += node.offsetTop
    const parent = node.offsetParent
    if (parent) top += parent.clientTop
    node = parent
  }
  return top
}

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value
}

function easeOutCubic(t) {
  return 1 - (1 - t) * (1 - t) * (1 - t)
}

export function initScrollEngine(mainEl) {
  const root = document.documentElement
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  let tracked = []
  let coverEl = null
  let coverHeight = 1
  let rafId = 0
  let lastTime = 0
  let disposed = false
  let smoothY = window.scrollY
  let targetY = window.scrollY
  let smoothVelocity = 0
  let scrollTurn = smoothY * 0.11

  function setVar(el, name, next, cacheKey, decimals = 3) {
    const rounded = Number(next.toFixed(decimals))
    if (el[cacheKey] === rounded) return
    el[cacheKey] = rounded
    el.style.setProperty(name, String(rounded))
  }

  function applyReducedMotionState() {
    delete root.dataset.scrollReady
    root.style.setProperty('--scroll-p', '0')
    root.style.setProperty('--scroll-v', '0')
    root.style.setProperty('--scroll-turn', '0deg')

    if (coverEl) coverEl.style.setProperty('--hero-exit', '0')
    for (const item of tracked) {
      item.el.style.setProperty('--p', '1')
      item.el.style.setProperty('--depth', '0')
    }

    engineState = {
      smoothY: window.scrollY,
      targetY: window.scrollY,
      velocity: 0,
      vh: window.innerHeight,
      maxScroll: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    }
    for (const fn of subscribers) fn(engineState)
  }

  function measure() {
    coverEl = mainEl?.querySelector('.cover') || null
    coverHeight = Math.max(1, coverEl?.offsetHeight || window.innerHeight)

    const nodes = new Set()
    const scope = document.body
    scope.querySelectorAll(SELECTORS).forEach((el) => nodes.add(el))

    tracked = Array.from(nodes).map((el) => {
      const staggerRaw = getComputedStyle(el).getPropertyValue('--arrival-start').trim()
      const stagger = Number.parseFloat(staggerRaw) || 0
      return {
        el,
        top: getDocumentTop(el),
        height: el.offsetHeight || 1,
        stagger,
      }
    })
  }

  function renderFrame(dt) {
    const vh = window.innerHeight || 1
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh)
    targetY = window.scrollY

    const diff = targetY - smoothY
    const absDiff = Math.abs(diff)
    const prevSmoothY = smoothY

    if (absDiff < 0.25 || dt <= 0) {
      smoothY = targetY
    } else if (absDiff > vh * 1.35) {
      const jumpRate = 1 - Math.exp(-30 * dt)
      smoothY += diff * jumpRate
    } else {
      const speedFactor = 12 + Math.min(44, absDiff * 0.16)
      const rate = 1 - Math.exp(-speedFactor * dt)
      smoothY += diff * rate
    }

    const deltaSmooth = smoothY - prevSmoothY
    const instantVelocity = dt > 0 ? Math.abs(deltaSmooth) / dt : 0
    const velLerp = dt > 0 ? 1 - Math.exp(-14 * dt) : 1
    smoothVelocity += (instantVelocity - smoothVelocity) * velLerp

    const normVel = clamp(smoothVelocity / 2200, 0, 1)
    scrollTurn += deltaSmooth * (0.1 + normVel * 0.14)

    const pageProgress = maxScroll > 0 ? clamp(smoothY / maxScroll, 0, 1) : 1
    setVar(root, '--scroll-p', pageProgress, '_sp')
    setVar(root, '--scroll-v', normVel, '_sv')

    const roundedTurn = Number(scrollTurn.toFixed(2))
    if (root._st !== roundedTurn) {
      root._st = roundedTurn
      root.style.setProperty('--scroll-turn', `${roundedTurn}deg`)
    }

    if (coverEl) {
      const heroExit = clamp(smoothY / (coverHeight * 0.9), 0, 1)
      setVar(coverEl, '--hero-exit', heroExit, '_he')
    }

    const travel = clamp(vh * 0.3, 150, 300)
    const viewportCenter = smoothY + vh * 0.5

    for (let i = 0; i < tracked.length; i++) {
      const item = tracked[i]
      const { el, top, height, stagger } = item

      let p
      if (maxScroll <= 0) {
        p = 1
      } else {
        const enterAt = Math.min(top - vh * 0.96 + stagger, Math.max(0, maxScroll - 96))
        const maxComplete = Math.max(enterAt + 64, maxScroll - 6)
        const completeAt = Math.min(enterAt + travel, maxComplete)
        const span = Math.max(1, completeAt - enterAt)
        const raw = clamp((smoothY - enterAt) / span, 0, 1)
        p = easeOutCubic(raw)
      }

      const centerY = top + height * 0.5
      const depth = clamp((centerY - viewportCenter) / (vh * 0.65 + height * 0.5), -1, 1)

      setVar(el, '--p', p, '_sp')
      setVar(el, '--depth', depth, '_sd')
    }

    engineState = { smoothY, targetY, velocity: normVel, vh, maxScroll }
    for (const fn of subscribers) fn(engineState)

    return absDiff >= 0.25 || smoothVelocity > 6
  }

  function tick(now) {
    rafId = 0
    const dt = lastTime ? clamp((now - lastTime) / 1000, 0.001, 0.05) : 0.016
    lastTime = now

    if (reducedMotionQuery.matches) {
      applyReducedMotionState()
      return
    }

    if (renderFrame(dt)) {
      rafId = requestAnimationFrame(tick)
    } else {
      lastTime = 0
    }
  }

  function wake() {
    if (reducedMotionQuery.matches) {
      applyReducedMotionState()
      return
    }
    if (!rafId) {
      lastTime = performance.now()
      rafId = requestAnimationFrame(tick)
    }
  }

  function onScroll() {
    targetY = window.scrollY
    wake()
  }

  function onResize() {
    measure()
    if (reducedMotionQuery.matches) {
      applyReducedMotionState()
    } else {
      renderFrame(0)
      wake()
    }
  }

  function onMotionChange() {
    if (reducedMotionQuery.matches) {
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
      applyReducedMotionState()
    } else {
      root.dataset.scrollReady = 'true'
      measure()
      smoothY = window.scrollY
      targetY = window.scrollY
      scrollTurn = smoothY * 0.11
      renderFrame(0)
    }
  }

  measure()
  if (reducedMotionQuery.matches) {
    applyReducedMotionState()
  } else {
    root.dataset.scrollReady = 'true'
    smoothY = window.scrollY
    targetY = window.scrollY
    scrollTurn = smoothY * 0.11
    renderFrame(0)
  }

  const resizeObserver = new ResizeObserver(() => {
    if (disposed) return
    measure()
    if (reducedMotionQuery.matches) {
      applyReducedMotionState()
    } else {
      renderFrame(0)
    }
  })

  if (mainEl) resizeObserver.observe(mainEl)
  resizeObserver.observe(document.body)

  const imgs = mainEl ? Array.from(mainEl.querySelectorAll('img')) : []
  for (const img of imgs) {
    if (!img.complete) img.addEventListener('load', onResize, { once: true })
  }

  document.fonts?.ready.then(() => {
    if (!disposed) onResize()
  })

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  reducedMotionQuery.addEventListener('change', onMotionChange)

  return () => {
    disposed = true
    if (rafId) cancelAnimationFrame(rafId)
    resizeObserver.disconnect()
    for (const img of imgs) img.removeEventListener('load', onResize)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    reducedMotionQuery.removeEventListener('change', onMotionChange)
    delete root.dataset.scrollReady
  }
}
