import { ChevronLeft, ChevronRight, Play, RotateCcw, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { profile } from './content'
import type { MirrorFinish, MirrorRenderer, MirrorSubject } from './mirrorRenderer'

export function MirrorScene() {
  const view = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const photo = useRef<HTMLImageElement>(null)
  const renderer = useRef<MirrorRenderer>(null)
  const angle = useRef(0)
  const lean = useRef({ x: 0, y: 0 })
  const selectedFinish = useRef<MirrorFinish>('chrome')
  const selectedSubject = useRef<MirrorSubject>('portrait')
  const drag = useRef<{ id: number; x: number; angle: number }>(null)
  const animation = useRef<number | null>(null)
  const [finish, setFinish] = useState<MirrorFinish>('chrome')
  const [subject, setSubject] = useState<MirrorSubject>('portrait')
  const [spinning, setSpinning] = useState(false)
  const [hasWebGL, setHasWebGL] = useState(false)

  function rotate(next: number) {
    angle.current = next % (2 * Math.PI)
    renderer.current?.setRotation(angle.current, lean.current.x, lean.current.y)
    view.current?.style.setProperty('--turn', String(angle.current) + 'rad')
  }

  function tilt(x: number, y: number) {
    lean.current = { x, y }
    renderer.current?.setRotation(angle.current, x, y)
    view.current?.style.setProperty('--tilt-x', String(x) + 'rad')
    view.current?.style.setProperty('--tilt-y', String(y) + 'rad')
  }

  function stopAnimation() {
    if (animation.current !== null) window.cancelAnimationFrame(animation.current)
    animation.current = null
    setSpinning(false)
  }

  function animateTurn(from: number, to: number, duration: number, fullSpin: boolean) {
    stopAnimation()
    tilt(0, 0)
    setSpinning(fullSpin)
    rotate(from)
    const start = performance.now()

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = progress * progress * (3 - 2 * progress)
      rotate(from + (to - from) * eased)
      if (progress < 1) animation.current = window.requestAnimationFrame(tick)
      else {
        animation.current = null
        setSpinning(false)
      }
    }

    animation.current = window.requestAnimationFrame(tick)
  }

  useEffect(() => {
    const surface = canvas.current
    const viewport = view.current
    const image = photo.current
    if (!surface || !viewport || !image) return
    let disposed = false
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const loseContext = () => setHasWebGL(false)
    const respectMotion = () => { if (motion.matches) stopAnimation() }
    motion.addEventListener('change', respectMotion)
    surface.addEventListener('webglcontextlost', loseContext)

    if (!motion.matches && viewport.getBoundingClientRect().top < window.innerHeight) {
      animateTurn(0.56, 0, 1450, false)
    }

    Promise.all([import('./mirrorRenderer'), image.decode()]).then(([{ createMirrorRenderer }]) => {
      if (disposed) return
      renderer.current = createMirrorRenderer(surface, viewport, image)
      renderer.current.setSubject(selectedSubject.current)
      renderer.current.setRotation(angle.current, lean.current.x, lean.current.y)
      renderer.current.setFinish(selectedFinish.current)
      setHasWebGL(true)
    }).catch(() => {
      if (!disposed) setHasWebGL(false)
    })
    return () => {
      disposed = true
      motion.removeEventListener('change', respectMotion)
      surface.removeEventListener('webglcontextlost', loseContext)
      if (animation.current !== null) window.cancelAnimationFrame(animation.current)
      animation.current = null
      renderer.current?.dispose()
      renderer.current = null
    }
  }, [])

  function chooseSubject(next: MirrorSubject) {
    if (selectedSubject.current === next) return
    stopAnimation()
    selectedSubject.current = next
    renderer.current?.setSubject(next)
    tilt(0, 0)
    rotate(0)
    setSubject(next)
  }

  function changeFinish(next: MirrorFinish) {
    selectedFinish.current = next
    renderer.current?.setFinish(next)
    setFinish(next)
  }

  function turnManually(next: number) {
    stopAnimation()
    tilt(0, 0)
    rotate(next)
  }

  function toggleSpin() {
    if (spinning) stopAnimation()
    else animateTurn(angle.current, angle.current + 2 * Math.PI, 3950, true)
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    stopAnimation()
    tilt(0, 0)
    drag.current = { id: event.pointerId, x: event.clientX, angle: angle.current }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current
    if (active?.id === event.pointerId) {
      rotate(active.angle + (event.clientX - active.x) * 0.012)
      return
    }

    if (
      active || event.pointerType !== 'mouse' || selectedSubject.current !== 'portrait' ||
      animation.current !== null || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    tilt((0.5 - (event.clientY - top) / height) * 0.22, ((event.clientX - left) / width - 0.5) * 0.34)
  }

  const portraitActive = subject === 'portrait'
  const spinLabel = spinning ? 'Stop spin' : portraitActive ? 'Spin portrait' : 'Spin sculpture'
  return (
    <figure className="mirror-scene" data-finish={finish} data-subject={subject}>
      <div
        className="sculpture-view"
        ref={view}
        data-renderer={hasWebGL ? 'webgl' : 'fallback'}
        role="img"
        aria-label={portraitActive ? 'Portrait of Aditya Jain in a rotating mirrored frame' : 'Interlocking metallic sculpture above a circular mirror'}
        onPointerDown={beginDrag}
        onPointerMove={movePointer}
        onPointerLeave={() => tilt(0, 0)}
        onLostPointerCapture={() => { drag.current = null }}
      >
        <div className="sculpture-fallback" aria-hidden="true">
          <span className="fallback-floor" />
          <div className="fallback-form"><span /><span /><span /></div>
          <div className="fallback-portrait">
            <div className="portrait-side">
              <img ref={photo} src={profile.portrait} width={640} height={640} decoding="async" fetchPriority="high" alt="" draggable={false} />
            </div>
            <div className="portrait-side portrait-side-back">
              <img src={profile.portrait} width={640} height={640} decoding="async" alt="" draggable={false} />
            </div>
          </div>
        </div>
        <canvas ref={canvas} aria-hidden="true" />
        <span className="scene-instruction" aria-hidden="true">Drag to rotate</span>
      </div>
      <div className="subject-controls" role="group" aria-label="Displayed object">
        <button type="button" aria-pressed={portraitActive} onClick={() => chooseSubject('portrait')}>Portrait</button>
        <button type="button" aria-pressed={!portraitActive} onClick={() => chooseSubject('sculpture')}>Sculpture</button>
      </div>
      <figcaption className="scene-toolbar">
        <div className="finish-controls" role="group" aria-label="Mirror finish">
          <button type="button" aria-pressed={finish === 'chrome'} onClick={() => changeFinish('chrome')}>Chrome</button>
          <button type="button" aria-pressed={finish === 'obsidian'} onClick={() => changeFinish('obsidian')}>Obsidian</button>
        </div>
        <div className="rotation-controls" role="group" aria-label="Rotate the gallery object">
          <button type="button" aria-label="Rotate left" onClick={() => turnManually(angle.current - 0.46)}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Reset rotation" onClick={() => turnManually(0)}><RotateCcw size={15} /></button>
          <button type="button" aria-label="Rotate right" onClick={() => turnManually(angle.current + 0.46)}><ChevronRight size={18} /></button>
          <button className="spin-control" type="button" aria-label={spinLabel} title={spinLabel} onClick={toggleSpin}>
            {spinning ? <Square size={13} /> : <Play size={14} />}
            <span>{spinning ? 'Stop' : 'Spin'}</span>
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
