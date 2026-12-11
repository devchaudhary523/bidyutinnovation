// Preloader controller. A plain script, so it runs before the app bundle.
// The splash stays until the page, its fonts and the hero particles are ready.
;(() => {
  const MIN_MS = 4200 // long enough for the intro animation to play
  const MAX_MS = 9000 // never hold the visitor longer than this
  const FLY_AT_MS = 1050
  const READY_MS = 650
  const VOICE_AT_MS = 1600 // as the BIDYUT title folds in
  const WELCOME =
    'Welcome to Bidyut Innovation. Building an intelligent future through A I and robotics.'
  const STAGES = [
    [0, 'Booting AI core'],
    [28, 'Calibrating robots'],
    [55, 'Powering the smart city'],
    [82, 'Connecting innovators'],
    [100, 'Ready'],
  ]

  const splash = document.querySelector('.bs-splash')
  if (!splash) return
  // The preloader belongs to the home page only.
  if (location.pathname !== '/') return splash.remove()

  // Read by src/splash.js, so the hero waits to animate until it can be seen.
  window.biSplashActive = true

  const root = document.documentElement
  const find = (name) => splash.querySelector(`[data-bs-${name}]`)
  const progress = find('progress')
  const percent = find('pct')
  const stage = find('stage')
  const intro = find('intro')
  const target = find('target')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const minTime = reduced ? 900 : MIN_MS

  splash.classList.add('bs-js')
  root.classList.add('bs-lock')

  let loaded = false
  let fontsReady = false
  window.addEventListener('load', () => {
    loaded = true
    // Asked after load, so that fonts requested by the page are included.
    document.fonts.ready.then(() => (fontsReady = true))
  })

  // The big mark in the middle flies down into its place beside the wordmark.
  const land = () => splash.classList.add('bs-landed')
  const flight = setTimeout(() => {
    const from = intro.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    if (reduced || !from.width || !to.width) return land()
    const x = to.left + to.width / 2 - (from.left + from.width / 2)
    const y = to.top + to.height / 2 - (from.top + from.height / 2)
    splash.classList.add('bs-flying')
    intro.style.transition = 'transform 0.9s cubic-bezier(0.65, 0, 0.25, 1)'
    intro.style.transform = `translate(${x}px, ${y}px) scale(${to.width / from.width})`
    setTimeout(land, 900)
  }, reduced ? 0 : FLY_AT_MS)

  // Sound (sound.js): a synthesised beat and a spoken welcome, on by default. It
  // starts with the page where the browser allows that. Where the browser blocks
  // it, it starts on the first click, tap or key press, in step with the animation.
  const start = performance.now()
  const engine = reduced ? null : window.createSplashSound?.({ t0: start })
  const sound = engine?.supported ? engine : null
  let voiceTimer = 0
  let spoken = false
  let leaving = false

  const turnOn = () =>
    sound.enable().then((playing) => {
      if (leaving || !playing || spoken) return
      clearTimeout(voiceTimer) // the try on load and a first click can both land
      voiceTimer = setTimeout(() => {
        spoken = true
        sound.speak(WELCOME)
      }, Math.max(0, VOICE_AT_MS - (performance.now() - start)))
    })
  const cancelVoice = () => {
    clearTimeout(voiceTimer)
    window.speechSynthesis?.cancel()
  }

  // pointerup, not pointerdown: touch screens only unlock sound on release.
  const onGesture = (event) => {
    // "Skip intro" and Escape must not start it.
    if (event.target.closest?.('button') || event.key === 'Escape') return
    if (!sound.running) turnOn()
  }
  const stopListening = () => {
    window.removeEventListener('pointerup', onGesture)
    window.removeEventListener('keydown', onGesture)
  }

  if (sound) {
    window.speechSynthesis?.getVoices() // some browsers load the list on first ask
    window.addEventListener('pointerup', onGesture)
    window.addEventListener('keydown', onGesture)
    turnOn()
  }

  let value = 0
  const paint = () => {
    progress.style.setProperty('--p', (value / 100).toFixed(4))
    progress.setAttribute('aria-valuenow', String(Math.round(value)))
    percent.textContent = String(Math.round(value)).padStart(3, '0') // the % sign comes from CSS
    const label = STAGES.findLast(([at]) => value >= at)[1]
    if (stage.textContent !== label) stage.textContent = label
  }

  let frame = 0
  // finished: loading ran to the end, so "SYSTEM READY" shows before it opens.
  // Skipping (click or Escape) opens straight away.
  const leave = (finished) => {
    if (leaving) return
    leaving = true
    cancelAnimationFrame(frame)
    clearTimeout(flight)
    window.removeEventListener('keydown', onKey)
    if (sound) {
      stopListening()
      // The welcome finishes over the opening page, unless the intro is skipped.
      if (finished === true) sound.ready()
      else cancelVoice()
    }
    value = 100
    paint()
    land()
    splash.classList.add('bs-ready')
    setTimeout(open, finished === true && !reduced ? READY_MS : 0)
  }

  const open = () => {
    splash.classList.add('bs-exit')
    sound?.exit()
    // Start the page's own entrance as the two halves begin to part.
    setTimeout(() => {
      window.biRevealed = true
      window.dispatchEvent(new Event('bi:reveal'))
    }, reduced ? 0 : 400)
    setTimeout(() => {
      sound?.destroy()
      splash.remove()
      root.classList.remove('bs-lock')
      // The scrollbar is back, so let scroll-driven sections measure again.
      window.dispatchEvent(new Event('resize'))
    }, reduced ? 350 : 1250)
  }

  const onKey = (event) => event.key === 'Escape' && leave()
  window.addEventListener('keydown', onKey)
  find('skip').addEventListener('click', leave)

  let previous = start
  const tick = (now) => {
    const elapsed = now - start
    const step = Math.min(100, now - previous)
    previous = now
    const ready = loaded && fontsReady && window.biHeroReady
    const done = (ready && elapsed >= minTime) || elapsed >= MAX_MS
    // Creeps towards 92% while waiting, then runs to the end.
    const goal = done ? 100 : 92 * (1 - Math.exp(-elapsed / (minTime * 0.7)))
    value += (goal - value) * (1 - Math.exp(-step / (done ? 60 : 120)))
    if (done && value > 99.2) return leave(true)
    paint()
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
})()
