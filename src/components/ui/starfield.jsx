import React, { useRef, useEffect } from "react"

// Simple canvas-based starfield with twinkle effect
export default function Starfield({ stars = 120, speed = 0.02 }) {
  const ref = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")

    let width = canvas.clientWidth
    let height = canvas.clientHeight
    const dpr = Math.max(1, window.devicePixelRatio || 1)

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    // create stars
    const starArray = Array.from({ length: stars }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.8 + 0.2,
      twinkle: Math.random() * 0.05 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }))

    let hue = 260 // subtle purple tint to match theme

    function draw() {
      ctx.clearRect(0, 0, width, height)
      // subtle radial gradient center glow
      const g = ctx.createRadialGradient(width / 2, height, 0, width / 2, height, Math.max(width, height))
      g.addColorStop(0, "rgba(40,14,60,0.05)")
      g.addColorStop(1, "rgba(10,8,12,0.6)")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)

      // draw stars
      for (let i = 0; i < starArray.length; i++) {
        const s = starArray[i]
        // twinkle
        s.phase += s.twinkle
        const a = s.alpha * (0.6 + 0.4 * Math.sin(s.phase))

        ctx.beginPath()
        ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${a})`
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // slow pan
      for (let i = 0; i < starArray.length; i++) {
        const s = starArray[i]
        s.x -= speed * (s.r + 0.2)
        if (s.x < -10) s.x = width + 10
      }

      animationRef.current = requestAnimationFrame(draw)
    }

    animationRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [stars, speed])

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none"
      aria-hidden
    />
  )
}
