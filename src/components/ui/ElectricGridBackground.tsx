import { useEffect, useRef } from 'react'
import type { ThemeMode } from '../../types/portfolio'

interface ElectricGridBackgroundProps {
  readonly theme: ThemeMode
  readonly className?: string
}

interface GridPoint {
  readonly x: number
  readonly y: number
}

interface BoltSegment {
  readonly ax: number
  readonly ay: number
  readonly bx: number
  readonly by: number
  readonly length: number
  readonly startDist: number
  readonly tx: number
  readonly ty: number
  readonly nx: number
  readonly ny: number
}

interface ElectricBolt {
  readonly segments: readonly BoltSegment[]
  readonly totalLength: number
  readonly speed: number
  readonly tailLength: number
  headDist: number
  jitterOffsets: number[]
  nextJitterAt: number
}

const CRACKLE_SUBDIVISIONS = 9

function buildGridBolt(width: number, height: number, cellSize: number): ElectricBolt | null {
  const maxCols = Math.floor(width / cellSize)
  const maxRows = Math.floor(height / cellSize)
  if (maxCols < 2 || maxRows < 2) return null

  const startHorizontal = Math.random() < 0.52
  const points: GridPoint[] = []

  if (startHorizontal) {
    const row = 1 + Math.floor(Math.random() * Math.max(1, maxRows - 1))
    const goingRight = Math.random() < 0.5
    const startCol = goingRight
      ? Math.floor(Math.random() * Math.max(1, Math.floor(maxCols * 0.45)))
      : maxCols - Math.floor(Math.random() * Math.max(1, Math.floor(maxCols * 0.45)))
    const spanCols = 4 + Math.floor(Math.random() * Math.max(3, Math.floor(maxCols * 0.65)))
    const midCol = goingRight
      ? Math.min(maxCols + 1, startCol + spanCols)
      : Math.max(-1, startCol - spanCols)

    points.push({ x: startCol * cellSize + 0.5, y: row * cellSize + 0.5 })
    points.push({ x: midCol * cellSize + 0.5, y: row * cellSize + 0.5 })

    // 32% de chance de dobrar 90° em uma interseção para uma linha vertical
    if (Math.random() < 0.32 && midCol >= 1 && midCol <= maxCols - 1) {
      const goingDown = Math.random() < 0.5
      const spanRows = 3 + Math.floor(Math.random() * 5)
      const endRow = goingDown
        ? Math.min(maxRows + 1, row + spanRows)
        : Math.max(-1, row - spanRows)
      points.push({ x: midCol * cellSize + 0.5, y: endRow * cellSize + 0.5 })
    }
  } else {
    const col = 1 + Math.floor(Math.random() * Math.max(1, maxCols - 1))
    const goingDown = Math.random() < 0.5
    const startRow = goingDown
      ? Math.floor(Math.random() * Math.max(1, Math.floor(maxRows * 0.45)))
      : maxRows - Math.floor(Math.random() * Math.max(1, Math.floor(maxRows * 0.45)))
    const spanRows = 4 + Math.floor(Math.random() * Math.max(3, Math.floor(maxRows * 0.65)))
    const midRow = goingDown
      ? Math.min(maxRows + 1, startRow + spanRows)
      : Math.max(-1, startRow - spanRows)

    points.push({ x: col * cellSize + 0.5, y: startRow * cellSize + 0.5 })
    points.push({ x: col * cellSize + 0.5, y: midRow * cellSize + 0.5 })

    // 32% de chance de dobrar 90° em uma interseção para uma linha horizontal
    if (Math.random() < 0.32 && midRow >= 1 && midRow <= maxRows - 1) {
      const goingRight = Math.random() < 0.5
      const spanCols = 3 + Math.floor(Math.random() * 5)
      const endCol = goingRight
        ? Math.min(maxCols + 1, col + spanCols)
        : Math.max(-1, col - spanCols)
      points.push({ x: endCol * cellSize + 0.5, y: midRow * cellSize + 0.5 })
    }
  }

  const segments: BoltSegment[] = []
  let accumulated = 0
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    if (!a || !b) continue
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    if (len < 1) continue
    const tx = (b.x - a.x) / len
    const ty = (b.y - a.y) / len
    segments.push({
      ax: a.x,
      ay: a.y,
      bx: b.x,
      by: b.y,
      length: len,
      startDist: accumulated,
      tx,
      ty,
      nx: -ty,
      ny: tx,
    })
    accumulated += len
  }

  if (segments.length === 0) return null

  return {
    segments,
    totalLength: accumulated,
    speed: 380 + Math.random() * 240,
    tailLength: 170 + Math.random() * 140,
    headDist: 0,
    jitterOffsets: Array.from(
      { length: CRACKLE_SUBDIVISIONS },
      () => (Math.random() - 0.5) * 5,
    ),
    nextJitterAt: 0,
  }
}

interface SampledBoltPoint {
  readonly x: number
  readonly y: number
  readonly tx: number
  readonly ty: number
  readonly nx: number
  readonly ny: number
}

function samplePointAt(bolt: ElectricBolt, dist: number): SampledBoltPoint | null {
  const clamped = Math.max(0, Math.min(bolt.totalLength, dist))
  for (let i = bolt.segments.length - 1; i >= 0; i--) {
    const seg = bolt.segments[i]
    if (!seg) continue
    if (clamped >= seg.startDist || i === 0) {
      const t = Math.max(0, Math.min(1, (clamped - seg.startDist) / seg.length))
      return {
        x: seg.ax + (seg.bx - seg.ax) * t,
        y: seg.ay + (seg.by - seg.ay) * t,
        tx: seg.tx,
        ty: seg.ty,
        nx: seg.nx,
        ny: seg.ny,
      }
    }
  }
  return null
}

/**
 * Plano de fundo dinâmico em Canvas 2D:
 * Dispara pulsos e raios elétricos aleatórios exatamente sobre as linhas
 * horizontais e verticais da malha técnica (64px no mobile, 96px no desktop).
 */
export function ElectricGridBackground({
  theme,
  className = 'pointer-events-none absolute inset-0 z-0',
}: ElectricGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const themeRef = useRef<ThemeMode>(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let cellSize = 96
    let rafId = 0
    let lastTime = performance.now()
    let nextSpawnAt = lastTime + 120
    const bolts: ElectricBolt[] = []

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      cellSize = width >= 768 ? 96 : 64
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    updateCanvasSize()

    // Semeia 1 raio inicial discreto ao abrir
    const initial = buildGridBolt(width, height, cellSize)
    if (initial) {
      initial.headDist = initial.totalLength * 0.2
      bolts.push(initial)
    }

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      const maxConcurrent = width >= 768 ? 2 : 1
      if (now >= nextSpawnAt && bolts.length < maxConcurrent && !document.hidden) {
        const spawned = buildGridBolt(width, height, cellSize)
        if (spawned) {
          bolts.push(spawned)
        }
        nextSpawnAt = now + 650 + Math.random() * 950
      }

      const isLight = themeRef.current === 'light'
      const glowStroke = isLight ? 'rgba(22, 178, 84, 0.20)' : 'rgba(22, 178, 84, 0.24)'
      const midStroke = isLight ? 'rgba(22, 178, 84, 0.72)' : 'rgba(22, 178, 84, 0.85)'
      const arcCoreStroke = isLight ? 'rgba(22, 178, 84, 0.92)' : '#16B254'
      const tipGlowInner = isLight ? 'rgba(22, 178, 84, 0.42)' : 'rgba(22, 178, 84, 0.55)'
      const tipGlowOuter = 'rgba(22, 178, 84, 0)'
      const tipCoreFill = '#16B254'

      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i]
        if (!bolt) continue

        bolt.headDist += bolt.speed * dt
        const tailStart = bolt.headDist - bolt.tailLength

        if (tailStart >= bolt.totalLength) {
          bolts.splice(i, 1)
          continue
        }

        const clampedStart = Math.max(0, tailStart)
        const clampedEnd = Math.min(bolt.totalLength, bolt.headDist)
        if (clampedEnd - clampedStart < 2) continue

        // Fade suave quando a ponta já chegou ao fim da trilha
        const fadeOut =
          bolt.headDist > bolt.totalLength
            ? Math.max(0, 1 - (bolt.headDist - bolt.totalLength) / bolt.tailLength)
            : 1

        ctx.save()
        ctx.globalAlpha = fadeOut

        // Coleta vértices exatos da sub-trilha ativa sobre as linhas do grid
        const trailPoints: GridPoint[] = []
        const startPt = samplePointAt(bolt, clampedStart)
        if (startPt) trailPoints.push(startPt)

        for (const seg of bolt.segments) {
          const segEndDist = seg.startDist + seg.length
          if (seg.startDist > clampedStart && seg.startDist < clampedEnd) {
            trailPoints.push({ x: seg.ax, y: seg.ay })
          }
          if (segEndDist > clampedStart && segEndDist < clampedEnd) {
            trailPoints.push({ x: seg.bx, y: seg.by })
          }
        }

        const headPt = samplePointAt(bolt, clampedEnd)
        if (headPt) trailPoints.push(headPt)

        if (trailPoints.length >= 2 && startPt && headPt) {
          const trailPath = new Path2D()
          trailPath.moveTo(trailPoints[0]!.x, trailPoints[0]!.y)
          for (let p = 1; p < trailPoints.length; p++) {
            trailPath.lineTo(trailPoints[p]!.x, trailPoints[p]!.y)
          }

          // 1. Halo mínimo e discreto acompanhando a linha do grid
          ctx.strokeStyle = glowStroke
          ctx.lineWidth = 2.6
          ctx.stroke(trailPath)

          // 2. Fio condutor fino e suave da cauda até a cabeça
          const grad = ctx.createLinearGradient(startPt.x, startPt.y, headPt.x, headPt.y)
          grad.addColorStop(0, tipGlowOuter)
          grad.addColorStop(0.6, glowStroke)
          grad.addColorStop(1, midStroke)

          ctx.strokeStyle = grad
          ctx.lineWidth = 0.9
          ctx.stroke(trailPath)
        }

        // 3. Filamento elétrico fino e discreto na ponta ativa
        if (bolt.headDist <= bolt.totalLength + 20 && headPt) {
          if (now >= bolt.nextJitterAt) {
            for (let j = 0; j < bolt.jitterOffsets.length; j++) {
              const progress = (j + 1) / (bolt.jitterOffsets.length + 1)
              const envelope = Math.sin(progress * Math.PI)
              bolt.jitterOffsets[j] = (Math.random() - 0.5) * 6 * envelope
            }
            bolt.nextJitterAt = now + 38
          }

          const arcSpan = Math.min(82, clampedEnd - clampedStart)
          if (arcSpan > 12) {
            const arcStartDist = clampedEnd - arcSpan
            const primaryArcPath = new Path2D()

            for (let step = 0; step <= CRACKLE_SUBDIVISIONS + 1; step++) {
              const ratio = step / (CRACKLE_SUBDIVISIONS + 1)
              const sample = samplePointAt(bolt, arcStartDist + arcSpan * ratio)
              if (!sample) continue

              const isEndpoint = step === 0 || step === CRACKLE_SUBDIVISIONS + 1
              const jitter = isEndpoint ? 0 : (bolt.jitterOffsets[step - 1] ?? 0)
              const px = sample.x + sample.nx * jitter
              const py = sample.y + sample.ny * jitter

              if (step === 0) {
                primaryArcPath.moveTo(px, py)
              } else {
                primaryArcPath.lineTo(px, py)
              }
            }

            // Brilho sutil + núcleo elétrico bem fino
            ctx.strokeStyle = glowStroke
            ctx.lineWidth = 2.2
            ctx.stroke(primaryArcPath)

            ctx.strokeStyle = arcCoreStroke
            ctx.lineWidth = 0.75
            ctx.stroke(primaryArcPath)
          }

          // 4. Fagulha mínima na cabeça do raio + micro-pulso nas interseções do grid
          const headGlow = ctx.createRadialGradient(
            headPt.x,
            headPt.y,
            0.5,
            headPt.x,
            headPt.y,
            5,
          )
          headGlow.addColorStop(0, tipGlowInner)
          headGlow.addColorStop(1, tipGlowOuter)
          ctx.fillStyle = headGlow
          ctx.beginPath()
          ctx.arc(headPt.x, headPt.y, 5, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = tipCoreFill
          ctx.beginPath()
          ctx.arc(headPt.x, headPt.y, 1.3, 0, Math.PI * 2)
          ctx.fill()

          const nearCol = Math.abs((headPt.x - 0.5) % cellSize) < 4
          const nearRow = Math.abs((headPt.y - 0.5) % cellSize) < 4
          if (nearCol && nearRow) {
            const ix = Math.round((headPt.x - 0.5) / cellSize) * cellSize + 0.5
            const iy = Math.round((headPt.y - 0.5) / cellSize) * cellSize + 0.5
            ctx.strokeStyle = midStroke
            ctx.lineWidth = 0.75
            ctx.beginPath()
            ctx.arc(ix, iy, 4, 0, Math.PI * 2)
            ctx.stroke()
          }
        }

        ctx.restore()
      }

      rafId = window.requestAnimationFrame(renderFrame)
    }

    rafId = window.requestAnimationFrame(renderFrame)
    window.addEventListener('resize', updateCanvasSize)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', updateCanvasSize)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
