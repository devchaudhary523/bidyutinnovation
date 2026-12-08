// The app's side of the preloader (public/splash/splash.js).
import { useEffect, useState } from 'react'
import { blurIn } from './blurIn'

const isRevealed = () => !window.biSplashActive || window.biRevealed === true

// Runs `callback` once the preloader has opened. Returns a function that cancels it.
export function whenRevealed(callback) {
  if (isRevealed()) {
    callback()
    return () => {}
  }
  window.addEventListener('bi:reveal', callback, { once: true })
  return () => window.removeEventListener('bi:reveal', callback)
}

export function useRevealed() {
  const [revealed, setRevealed] = useState(isRevealed)
  useEffect(() => whenRevealed(() => setRevealed(true)), [])
  return revealed
}

// `blurIn` that holds back until the preloader has opened.
export function useIntro() {
  const revealed = useRevealed()
  return { ...blurIn, animate: revealed ? 'show' : 'hidden' }
}

// Tells the preloader that the hero particles are on screen.
export function heroReady() {
  window.biHeroReady = true
}
