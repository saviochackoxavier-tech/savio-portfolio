import { useEffect, useRef, useState } from 'react'

/**
 * A very quiet two-oscillator drone, off by default. Browsers only allow audio
 * after a gesture, so this is a switch, never an autoplay.
 */
export function useRoomTone() {
  const [on, setOn] = useState(false)
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null)

  function toggle() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = audio.current?.ctx ?? new Ctx()
    if (ctx.state === 'suspended') void ctx.resume()

    let gain = audio.current?.gain
    if (!gain) {
      gain = ctx.createGain()
      gain.gain.value = 0
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 420
      const a = ctx.createOscillator()
      a.type = 'sine'
      a.frequency.value = 55
      const b = ctx.createOscillator()
      b.type = 'sine'
      b.frequency.value = 55.6
      a.connect(filter)
      b.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      a.start()
      b.start()
      audio.current = { ctx, gain }
    }

    gain.gain.setTargetAtTime(on ? 0 : 0.035, ctx.currentTime, on ? 0.2 : 0.8)
    setOn(!on)
  }

  useEffect(() => {
    return () => {
      void audio.current?.ctx.close()
    }
  }, [])

  return { on, toggle }
}
