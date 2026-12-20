'use client'

import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: 0 | 1 }

const LINK_DISTANCE = 130
const LINK_DISTANCE_SQ = LINK_DISTANCE * LINK_DISTANCE
const POINTER_DISTANCE = 160
const POINTER_DISTANCE_SQ = POINTER_DISTANCE * POINTER_DISTANCE

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let nodes: Node[] = []
    let width = 0
    let height = 0
    let frame = 0
    let running = true
    const pointer = { x: -9999, y: -9999 }
    let colors = readColors()

    function readColors() {
      const styles = getComputedStyle(document.documentElement)
      return {
        primary: styles.getPropertyValue('--primary').trim() || '#4f8cff',
        violet: styles.getPropertyValue('--violet').trim() || '#8b5cf6',
        isDark: document.documentElement.classList.contains('dark'),
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas!.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      const maxNodes = width < 768 ? 28 : 56
      const count = Math.min(maxNodes, Math.floor((width * height) / 22000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.8,
        hue: Math.random() > 0.7 ? 1 : 0,
      }))
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height)
      const baseAlpha = colors.isDark ? 1 : 0.7

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < LINK_DISTANCE_SQ) {
            const dist = Math.sqrt(distSq)
            ctx!.globalAlpha = (1 - dist / LINK_DISTANCE) * 0.22 * baseAlpha
            ctx!.strokeStyle = a.hue || b.hue ? colors.violet : colors.primary
            ctx!.lineWidth = 0.8
            ctx!.beginPath()
            ctx!.moveTo(a.x, a.y)
            ctx!.lineTo(b.x, b.y)
            ctx!.stroke()
          }
        }
        const pdx = a.x - pointer.x
        const pdy = a.y - pointer.y
        const pdSq = pdx * pdx + pdy * pdy
        if (pdSq < POINTER_DISTANCE_SQ) {
          const pd = Math.sqrt(pdSq)
          ctx!.globalAlpha = (1 - pd / POINTER_DISTANCE) * 0.35 * baseAlpha
          ctx!.strokeStyle = colors.primary
          ctx!.beginPath()
          ctx!.moveTo(a.x, a.y)
          ctx!.lineTo(pointer.x, pointer.y)
          ctx!.stroke()
        }
      }

      for (const n of nodes) {
        ctx!.globalAlpha = 0.75 * baseAlpha
        ctx!.fillStyle = n.hue ? colors.violet : colors.primary
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx!.fill()
      }
      ctx!.globalAlpha = 1
    }

    function step() {
      if (!running) return
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }
      draw()
      frame = requestAnimationFrame(step)
    }

    resize()
    draw()
    const isDesktop = window.matchMedia('(min-width: 768px)').matches
    if (!reduceMotion && isDesktop) {
      frame = requestAnimationFrame(step)
    }

    const onResize = () => {
      resize()
      if (reduceMotion) draw()
    }
    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (reduceMotion || !isDesktop) return
      if (entry.isIntersecting && !running) {
        running = true
        frame = requestAnimationFrame(step)
      } else if (!entry.isIntersecting) {
        running = false
        cancelAnimationFrame(frame)
      }
    })
    visibility.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      colors = readColors()
      if (reduceMotion) draw()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      visibility.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
}
