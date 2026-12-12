import {
  ACESFilmicToneMapping, CircleGeometry, Color, CylinderGeometry, DoubleSide,
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera,
  PlaneGeometry, PMREMGenerator, Scene, SRGBColorSpace, Texture, TorusKnotGeometry, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Reflector } from 'three/addons/objects/Reflector.js'

export type MirrorFinish = 'chrome' | 'obsidian'
export type MirrorSubject = 'portrait' | 'sculpture'

export interface MirrorRenderer {
  setRotation: (angle: number, tiltX: number, tiltY: number) => void
  setFinish: (finish: MirrorFinish) => void
  setSubject: (subject: MirrorSubject) => void
  dispose: () => void
}

export function createMirrorRenderer(
  canvas: HTMLCanvasElement,
  viewport: HTMLElement,
  image: HTMLImageElement,
): MirrorRenderer {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.setClearColor(0, 0)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15

  const studio = new Scene()
  studio.background = new Color('#1d2639')
  const lightPanels = [
    { size: [1.4, 6], position: [-4, 1, 2], color: '#e5f1ff', intensity: 6 },
    { size: [5, 1.2], position: [1, 5, 1], color: '#ffffff', intensity: 5 },
    { size: [2, 4], position: [4, 1, 1], color: '#7dc9ff', intensity: 5 },
    { size: [4, 3], position: [-1, 2, -4], color: '#9a9cff', intensity: 4 },
    { size: [4, 1], position: [1, -3, 3], color: '#80e1cf', intensity: 2 },
  ] as const
  for (const panel of lightPanels) {
    const [width, height] = panel.size
    const [x, y, z] = panel.position
    const mesh = new Mesh(
      new PlaneGeometry(width, height),
      new MeshBasicMaterial({ color: new Color(panel.color).multiplyScalar(panel.intensity), side: DoubleSide }),
    )
    mesh.position.set(x, y, z)
    mesh.lookAt(0, 0, 0)
    studio.add(mesh)
  }

  const pmrem = new PMREMGenerator(renderer)
  const environment = pmrem.fromScene(studio, 0.045)
  pmrem.dispose()
  studio.traverse(object => {
    if (object instanceof Mesh) {
      object.geometry.dispose()
      object.material.dispose()
    }
  })

  const scene = new Scene()
  scene.environment = environment.texture
  const camera = new PerspectiveCamera(37, 1, 0.1, 40)
  camera.position.set(0, 0.9, 7.25)
  camera.lookAt(0, -0.06, 0)

  const ornament = new Group()
  ornament.rotation.set(0.34, -0.34, -0.27)
  ornament.position.y = 0.27
  const metal = new MeshStandardMaterial({ color: '#f2f6ff', metalness: 1, roughness: 0.095, envMapIntensity: 1.2 })
  const knot = new Mesh(new TorusKnotGeometry(1.03, 0.28, 192, 28, 2, 3), metal)
  knot.scale.set(1.11, 1, 1)
  ornament.add(knot)
  ornament.visible = false
  scene.add(ornament)

  const photo = new Texture(image)
  photo.colorSpace = SRGBColorSpace
  photo.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4)
  photo.needsUpdate = true
  const photoMaterial = new MeshBasicMaterial({ map: photo, toneMapped: false })
  const photoFace = new PlaneGeometry(2.6, 2.6)
  const front = new Mesh(photoFace, photoMaterial)
  const back = new Mesh(photoFace, photoMaterial)
  front.position.z = 0.118
  back.position.z = -0.118
  back.rotation.y = Math.PI
  const frameBody = new Mesh(new RoundedBoxGeometry(2.85, 2.85, 0.23, 4, 0.115), metal)
  const portrait = new Group()
  portrait.rotation.set(0.12, -0.3, -0.1)
  portrait.position.y = 0.39
  portrait.add(frameBody, front, back)
  scene.add(portrait)

  const circle = new CircleGeometry(1.96, 72)
  const floor = new Reflector(circle, { color: '#8993ab', textureWidth: 400, textureHeight: 400 })
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, -1.46, 0)
  scene.add(floor)

  const base = new Mesh(
    new CylinderGeometry(1.96, 1.9, 0.12, 72),
    new MeshStandardMaterial({ color: '#29374e', metalness: 0.94, roughness: 0.23, envMapIntensity: 0.85 }),
  )
  base.position.y = -1.525
  scene.add(base)

  let frame: number | undefined
  function render() {
    if (frame !== undefined) return
    frame = window.requestAnimationFrame(() => {
      frame = undefined
      renderer.render(scene, camera)
    })
  }

  function resize(width: number, height: number) {
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    if (frame !== undefined) window.cancelAnimationFrame(frame)
    frame = undefined
    renderer.render(scene, camera)
  }

  resize(viewport.clientWidth, viewport.clientHeight)
  const size = new ResizeObserver(([entry]) => {
    resize(entry.contentRect.width, entry.contentRect.height)
  })
  size.observe(viewport)

  return {
    setRotation(angle, tiltX, tiltY) {
      ornament.rotation.y = -0.34 + angle
      portrait.rotation.x = 0.12 + tiltX
      portrait.rotation.y = -0.3 + angle + tiltY
      render()
    },
    setSubject(subject) {
      portrait.visible = subject === 'portrait'
      ornament.visible = subject === 'sculpture'
      render()
    },
    setFinish(finish) {
      const chrome = finish === 'chrome'
      metal.color.set(chrome ? '#f2f6ff' : '#323b61')
      metal.roughness = chrome ? 0.095 : 0.18
      metal.envMapIntensity = chrome ? 1.2 : 1.35
      render()
    },
    dispose() {
      size.disconnect()
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      floor.dispose()
      circle.dispose()
      knot.geometry.dispose()
      frameBody.geometry.dispose()
      photoFace.dispose()
      photoMaterial.dispose()
      photo.dispose()
      metal.dispose()
      base.geometry.dispose()
      base.material.dispose()
      environment.dispose()
      renderer.dispose()
    },
  }
}
