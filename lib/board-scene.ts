import * as THREE from "three"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js"
import graph from "@/lib/board-graph.json"

/** Half the board's size in mm, which is also how the heat map picture is cropped. */
const HALF = { x: 29.4, z: 11.83 }

/** How far each layer lifts when the board comes apart, the sliver between them when it's whole, and the order they're drawn in. */
const LAYERS: Record<string, { lift: number; gap: number; order: number }> = {
  layer4: { lift: -13, gap: -0.08, order: 0 }, // silkscreen, bottom
  layer6: { lift: -10, gap: -0.05, order: 1 }, // solder mask, bottom
  "copper-bottom": { lift: -6, gap: -0.02, order: 2 },
  layer7: { lift: -1, gap: 0, order: 3 }, // the board itself
  vias: { lift: -1, gap: 0, order: 4 },
  "copper-top": { lift: 4, gap: 0.02, order: 5 },
  layer5: { lift: 8.5, gap: 0.05, order: 6 }, // solder mask, top
  layer3: { lift: 8.7, gap: 0.08, order: 7 }, // silkscreen, top
}

/** Where the board sits at each stop of the story: tilt, turn, roll, then its place in units of half the screen. */
type Pose = { rot: [number, number, number]; wide: [number, number]; tall: [number, number]; size: number }
const POSES: Pose[] = [
  { rot: [0.78, 0.5, 0.1], wide: [0.4, -0.42], tall: [0, -0.52], size: 0.6 },
  { rot: [0.32, 0.62, 0], wide: [0.36, -0.02], tall: [0, -0.36], size: 0.6 },
  { rot: [1.0, 0.34, 0.06], wide: [0.38, 0], tall: [0, -0.36], size: 0.66 },
  { rot: [0.2, 0.5, 0], wide: [0.34, 0], tall: [0, -0.4], size: 0.66 },
]

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (v: number) => {
  const t = clamp(v)
  return t * t * t * (t * (6 * t - 15) + 10)
}
const mix = THREE.MathUtils.lerp

export type BoardScene = {
  /** Where the story is: 0 assembled, 1 apart, 2 hot, 3 a graph. */
  setStage(stage: number): void
  setPointer(x: number, y: number): void
  resize(): void
  dispose(): void
}

export async function createBoardScene(canvas: HTMLCanvasElement): Promise<BoardScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping

  const [gltf, heatMap] = await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/board.glb"),
    new THREE.TextureLoader().loadAsync("/board-heat-map.webp"),
  ])
  heatMap.colorSpace = THREE.SRGBColorSpace
  heatMap.flipY = false

  const scene = new THREE.Scene()
  const environment = new THREE.PMREMGenerator(renderer)
  scene.environment = environment.fromScene(new RoomEnvironment(), 0.03).texture
  scene.environmentIntensity = 0.42
  environment.dispose()
  const key = new THREE.DirectionalLight("#fff4dd", 1.9)
  key.position.set(-40, 90, 60)
  scene.add(key)

  const camera = new THREE.PerspectiveCamera(26, 1, 1, 1000)
  camera.position.z = 200
  const board = new THREE.Group()
  scene.add(board)

  const shared = { uHeatMap: { value: heatMap }, uEdge: { value: 40 }, uHeat: { value: 0 }, uToBoard: { value: new THREE.Matrix4() } }

  /** Paints the simulated temperature over whatever the light is doing, sweeping in from the hot end. */
  const heatable = (material: THREE.MeshStandardMaterial) => {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, shared)
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nuniform mat4 uToBoard; varying vec3 vBoard;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvBoard = (uToBoard * modelMatrix * vec4(transformed, 1.0)).xyz;")
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform sampler2D uHeatMap; uniform float uEdge; uniform float uHeat; varying vec3 vBoard;")
        .replace(
          "#include <opaque_fragment>",
          `vec2 heatUv = vec2(vBoard.x / ${(HALF.x * 2).toFixed(2)}, vBoard.z / ${(HALF.z * 2).toFixed(2)}) + 0.5;
           vec3 heat = texture2D(uHeatMap, clamp(heatUv, 0.004, 0.996)).rgb;
           float hot = uHeat * smoothstep(uEdge - 5.0, uEdge + 5.0, vBoard.x);
           float shade = 0.62 + 0.38 * clamp(dot(outgoingLight, vec3(0.6)), 0.0, 1.0);
           outgoingLight = mix(outgoingLight, heat * shade * 1.15, hot * 0.93);
           #include <opaque_fragment>`,
        )
    }
    return material
  }

  // The CAD export marks everything as rough metal, so decide from the colour what is really metal.
  const finish = (source: THREE.MeshStandardMaterial, name: string) => {
    const { r, g, b } = source.color
    const material = heatable(new THREE.MeshStandardMaterial({ color: source.color, side: THREE.DoubleSide, transparent: true }))
    const grey = Math.abs(r - g) < 0.05 && Math.abs(g - b) < 0.12 && r > 0.4 && r < 0.75
    const gold = r > 0.6 && b < 0.4 && g > 0.4 && g < 0.8
    material.metalness = grey || gold ? 1 : 0
    material.roughness = grey || gold ? 0.32 : 0.55
    if (name.startsWith("copper") || name === "vias") material.color.set("#e2ab4c")
    if (name === "layer7") material.color.set("#8f8a55")
    if (name === "layer5" || name === "layer6") {
      material.color.set("#16388f")
      material.opacity = 0.9
      material.roughness = 0.35
    }
    return material
  }

  const at = graph.at as unknown as Record<string, [number, number, number]>
  const layers: { mesh: THREE.Object3D; lift: number; gap: number; materials: { material: THREE.Material; opacity: number }[] }[] = []
  const parts: { name: string; node: THREE.Object3D; home: THREE.Vector3; graph: THREE.Vector3; lift: number; delay: number; grow: number }[] = []

  for (const node of [...gltf.scene.children]) {
    const layer = LAYERS[node.name]
    const materials: { material: THREE.Material; opacity: number }[] = []
    node.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      if (!o.geometry.attributes.normal) o.geometry = flat(o.geometry)
      o.material = finish(o.material, node.name)
      materials.push({ material: o.material, opacity: o.material.opacity })
      if (layer) o.renderOrder = layer.order
      else o.renderOrder = 10
    })
    // Compression leaves its own offset and scale on every node, so move a holder around it instead.
    const holder = new THREE.Group()
    const box = new THREE.Box3().setFromObject(node)
    if (layer) {
      holder.add(node)
      layers.push({ mesh: holder, lift: layer.lift, gap: layer.gap, materials })
    } else if (at[node.name]) {
      const size = box.getSize(new THREE.Vector3()).length()
      const home = box.getCenter(new THREE.Vector3())
      node.position.sub(home)
      holder.add(node)
      parts.push({
        name: node.name,
        node: holder,
        home,
        graph: new THREE.Vector3(...at[node.name]),
        // Bigger parts lift further, and the board comes apart from the USB end.
        lift: 13 + size * 0.55,
        delay: ((home.x + HALF.x) / (HALF.x * 2)) * 0.35,
        grow: clamp(3.4 / size, 0.55, 2.4),
      })
    }
    board.add(holder)
  }

  const byName = new Map(parts.map((p) => [p.name, p]))
  const links = graph.links.map(([a, b]) => [byName.get(a)!, byName.get(b)!]).filter(([a, b]) => a && b)
  const linkPositions = new THREE.BufferAttribute(new Float32Array(links.length * 6), 3)
  const linkMaterial = new THREE.LineBasicMaterial({ color: "#f2b93b", transparent: true, opacity: 0 })
  const lines = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute("position", linkPositions), linkMaterial)
  lines.frustumCulled = false
  board.add(lines)

  let target = 0
  let stage = 0
  let entered = 0
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let frame = 0
  let last = 0

  function draw() {
    const from = Math.min(2, Math.floor(stage))
    // Hold each pose for a while, then travel.
    const t = ease((stage - from - 0.12) / 0.76)
    const a = POSES[from]
    const b = POSES[from + 1]
    const apart = ease((stage - 0.12) / 0.76) * (1 - ease((stage - 1.1) / 0.5))
    const heat = ease((stage - 1.45) / 0.5)
    const loose = ease((stage - 2.1) / 0.75)
    const arrive = 1 - (1 - entered) ** 3

    const viewHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const viewWidth = viewHeight * camera.aspect
    const wide = camera.aspect > 1.1
    const place = (p: Pose) => (wide ? p.wide : p.tall)
    const size = (p: Pose) => (Math.min(viewWidth * (wide ? p.size : 1.02), viewHeight * 1.25) / 62) * (wide ? 0.92 : 0.9)

    board.scale.setScalar(mix(size(a), size(b), t))
    board.position.set(
      (mix(place(a)[0], place(b)[0], t) * viewWidth) / 2 + (1 - arrive) * viewWidth * 0.7,
      (mix(place(a)[1], place(b)[1], t) * viewHeight) / 2 - (1 - arrive) * viewHeight * 0.3,
      0,
    )
    board.rotation.set(
      mix(a.rot[0], b.rot[0], t) + pointer.y * 0.22 + (1 - arrive) * 1.4,
      mix(a.rot[1], b.rot[1], t) + pointer.x * 0.38 - (1 - arrive) * 3.2 + loose * (stage - 2.5) * 0.9,
      mix(a.rot[2], b.rot[2], t),
    )
    board.updateMatrixWorld()

    shared.uToBoard.value.copy(board.matrixWorld).invert()
    shared.uEdge.value = mix(HALF.x + 8, -HALF.x - 8, heat)
    shared.uHeat.value = heat > 0 ? 1 - ease((stage - 2.1) / 0.45) : 0

    for (const l of layers) {
      l.mesh.position.y = l.gap + l.lift * apart - loose * 22
      l.mesh.visible = loose < 0.7
      for (const m of l.materials) m.material.opacity = m.opacity * (1 - ease(loose / 0.7))
    }
    for (const p of parts) {
      const up = ease(clamp(apart * 1.35 - p.delay)) * p.lift
      p.node.position.set(p.home.x, p.home.y + up, p.home.z).lerp(p.graph, loose)
      p.node.scale.setScalar(mix(1, p.grow, loose))
      p.node.rotation.set(loose * 0.9, loose * p.home.x * 0.12, 0)
    }
    linkMaterial.opacity = ease((loose - 0.6) / 0.4) * 0.75
    lines.visible = loose > 0.6
    if (lines.visible) {
      links.forEach(([p, q], i) => {
        linkPositions.setXYZ(i * 2, p.node.position.x, p.node.position.y, p.node.position.z)
        linkPositions.setXYZ(i * 2 + 1, q.node.position.x, q.node.position.y, q.node.position.z)
      })
      linkPositions.needsUpdate = true
    }
    renderer.render(scene, camera)
  }

  /** Runs only while something is still settling, so a page at rest costs nothing. */
  function tick(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    const follow = 1 - Math.exp(-dt * 9)
    stage += (target - stage) * follow
    pointer.x += (pointer.tx - pointer.x) * follow * 0.6
    pointer.y += (pointer.ty - pointer.y) * follow * 0.6
    entered = Math.min(1, entered + dt / 1.5)
    draw()
    const moving = Math.abs(target - stage) + Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.0008 || entered < 1
    frame = moving ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    wake()
  }
  resize()

  return {
    setStage(value) {
      if (value === target) return
      target = value
      wake()
    },
    setPointer(x, y) {
      pointer.tx = x
      pointer.ty = y
      wake()
    },
    resize,
    dispose() {
      cancelAnimationFrame(frame)
      board.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
      heatMap.dispose()
      scene.environment?.dispose()
      renderer.dispose()
    },
  }
}

/** The model ships without normals to stay small. Hard edges suit it: these are chips and connectors. */
function flat(geometry: THREE.BufferGeometry) {
  const out = geometry.index ? geometry.toNonIndexed() : geometry
  out.computeVertexNormals()
  return out
}
