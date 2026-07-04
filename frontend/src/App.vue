<template>
  <div class="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
    <!-- Header -->
    <header class="border-b border-stone-700 px-6 py-4 flex items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-amber-400">古生物化石 3D 重建</h1>
        <p class="text-stone-400 text-sm">地层年代对比 · 多维生命演化分析</p>
      </div>
      <div class="ml-auto flex gap-2">
        <button v-for="mode in (['3d','timeline','compare'] as const)" :key="mode"
          @click="store.viewMode = mode"
          :class="['px-4 py-1.5 rounded text-sm font-medium transition',
            store.viewMode === mode ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-700']">
          {{ { '3d':'3D重建', timeline:'时间轴', compare:'对比分析' }[mode] }}
        </button>
      </div>
    </header>

    <div class="flex flex-1 overflow-hidden">
      <!-- Sidebar -->
      <aside class="w-72 bg-stone-900 border-r border-stone-700 flex flex-col">
        <div class="p-4 border-b border-stone-700 space-y-2">
          <input v-model="store.searchQuery" placeholder="搜索化石..."
            class="w-full bg-stone-800 border border-stone-600 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-amber-500"/>
          <div class="flex gap-2">
            <select v-model="store.filterEra"
              class="flex-1 bg-stone-800 border border-stone-600 rounded px-2 py-1 text-sm">
              <option v-for="era in store.eras" :key="era" :value="era">
                {{ era === 'all' ? '全部时代' : era }}
              </option>
            </select>
            <select v-model="store.filterEnv"
              class="flex-1 bg-stone-800 border border-stone-600 rounded px-2 py-1 text-sm">
              <option value="all">全部环境</option>
              <option value="terrestrial">陆地</option>
              <option value="marine">海洋</option>
              <option value="aerial">空中</option>
            </select>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-3 space-y-2">
          <div v-for="fossil in store.filteredFossils" :key="fossil.id"
            @click="store.selectFossil(fossil.id)"
            :class="['p-3 rounded-lg cursor-pointer border transition',
              store.selectedFossil?.id === fossil.id
                ? 'bg-amber-900/40 border-amber-600'
                : 'bg-stone-800 border-stone-700 hover:border-stone-500']">
            <div class="flex items-start justify-between">
              <div>
                <p class="font-medium text-sm">{{ fossil.name }}</p>
                <p class="text-xs text-stone-400 italic">{{ fossil.latinName }}</p>
              </div>
              <div v-if="store.viewMode === 'compare'"
                @click.stop="store.toggleCompare(fossil.id)"
                :class="['w-5 h-5 rounded border-2 flex items-center justify-center text-xs flex-shrink-0',
                  store.compareIds.includes(fossil.id) ? 'bg-amber-600 border-amber-600' : 'border-stone-500']">
                <span v-if="store.compareIds.includes(fossil.id)">✓</span>
              </div>
            </div>
            <div class="mt-1.5 flex gap-1 flex-wrap">
              <span class="text-xs px-1.5 py-0.5 rounded" :style="{ backgroundColor: eraColor(fossil.era) + '40', color: eraColor(fossil.era) }">
                {{ fossil.era }}
              </span>
              <span class="text-xs px-1.5 py-0.5 rounded bg-stone-700 text-stone-300">
                {{ fossil.period }}
              </span>
              <span class="text-xs px-1.5 py-0.5 rounded bg-stone-700 text-stone-400">
                {{ formatMya(fossil.mya) }} Ma
              </span>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main -->
      <main class="flex-1 flex flex-col overflow-hidden">
        <!-- 3D View -->
        <template v-if="store.viewMode === '3d'">
          <div class="flex-1 flex overflow-hidden">
            <div class="flex-1 relative bg-stone-950">
              <canvas ref="canvasRef" class="w-full h-full block" @mousedown="onMouseDown"
                @mousemove="onMouseMove" @mouseup="onMouseUp" @wheel="onWheel"/>
              <div class="absolute top-4 left-4 bg-stone-900/80 rounded px-3 py-2 text-xs text-stone-400">
                拖拽旋转 · 滚轮缩放
              </div>
              <div class="absolute top-4 right-4 flex gap-2">
                <button @click="store.autoRotate = !store.autoRotate"
                  :class="['px-3 py-1 rounded text-xs', store.autoRotate ? 'bg-amber-700' : 'bg-stone-700']">
                  {{ store.autoRotate ? '停止旋转' : '自动旋转' }}
                </button>
                <button @click="resetCamera" class="px-3 py-1 rounded text-xs bg-stone-700 hover:bg-stone-600">
                  重置视角
                </button>
              </div>
            </div>

            <!-- Info Panel -->
            <div v-if="store.selectedFossil" class="w-80 bg-stone-900 border-l border-stone-700 overflow-y-auto p-4 space-y-4">
              <div>
                <h2 class="text-xl font-bold text-amber-400">{{ store.selectedFossil.name }}</h2>
                <p class="text-stone-400 italic text-sm">{{ store.selectedFossil.latinName }}</p>
              </div>

              <div class="grid grid-cols-2 gap-2 text-sm">
                <div class="bg-stone-800 rounded p-2">
                  <p class="text-stone-500 text-xs">年代范围</p>
                  <p class="font-medium">{{ formatMya(store.selectedFossil.mya) }} ~ {{ formatMya(store.selectedFossil.myaEnd) }} Ma</p>
                </div>
                <div class="bg-stone-800 rounded p-2">
                  <p class="text-stone-500 text-xs">体长</p>
                  <p class="font-medium">{{ formatLength(store.selectedFossil.bodyLength) }}</p>
                </div>
                <div class="bg-stone-800 rounded p-2">
                  <p class="text-stone-500 text-xs">食性</p>
                  <p class="font-medium">{{ dietLabel(store.selectedFossil.diet) }}</p>
                </div>
                <div class="bg-stone-800 rounded p-2">
                  <p class="text-stone-500 text-xs">生境</p>
                  <p class="font-medium">{{ envLabel(store.selectedFossil.environment) }}</p>
                </div>
              </div>

              <div class="bg-stone-800 rounded p-3">
                <p class="text-stone-400 text-xs mb-1">地质年代</p>
                <p class="text-sm">{{ store.selectedFossil.era }} · {{ store.selectedFossil.period }}</p>
                <p class="text-xs text-stone-400 mt-1">发现地：{{ store.selectedFossil.location }}</p>
              </div>

              <div>
                <p class="text-stone-400 text-xs mb-2">分类学</p>
                <div class="space-y-1">
                  <div v-for="(taxon, i) in store.selectedFossil.taxonomy" :key="i"
                    class="flex items-center gap-2 text-xs">
                    <span class="text-stone-500 w-12">{{ ['界','门','纲','目','科','属'][i] }}</span>
                    <span class="text-stone-200">{{ taxon }}</span>
                  </div>
                </div>
              </div>

              <div class="bg-stone-800 rounded p-3">
                <p class="text-stone-400 text-xs mb-2">简介</p>
                <p class="text-sm text-stone-300 leading-relaxed">{{ store.selectedFossil.description }}</p>
              </div>

              <div class="bg-stone-800 rounded p-3">
                <p class="text-stone-400 text-xs mb-2">骨骼结构（{{ store.selectedFossil.model.bones.length }} 块）</p>
                <div class="flex flex-wrap gap-1">
                  <span v-for="bone in store.selectedFossil.model.bones" :key="bone.id"
                    class="text-xs bg-stone-700 text-stone-300 px-1.5 py-0.5 rounded">
                    {{ bone.name }}
                  </span>
                </div>
              </div>
            </div>
            <div v-else class="w-80 bg-stone-900 border-l border-stone-700 flex items-center justify-center text-stone-600">
              <p class="text-sm">← 选择化石查看详情</p>
            </div>
          </div>
        </template>

        <!-- Timeline -->
        <template v-else-if="store.viewMode === 'timeline'">
          <div class="flex-1 overflow-auto p-6">
            <h2 class="text-lg font-bold text-amber-400 mb-4">地质年代时间轴</h2>
            <div class="relative">
              <!-- Period bars -->
              <div v-for="period in store.periods" :key="period.name" class="mb-1">
                <div class="flex items-center gap-3">
                  <div class="w-24 text-right text-xs text-stone-400 flex-shrink-0">{{ period.name }}</div>
                  <div class="relative flex-1 h-8 rounded overflow-hidden"
                    :style="{ backgroundColor: period.color + '33', borderLeft: `3px solid ${period.color}` }">
                    <!-- Fossils in this period -->
                    <div v-for="fossil in getFossilsInPeriod(period)" :key="fossil.id"
                      @click="store.selectFossil(fossil.id)"
                      class="absolute top-1 bottom-1 rounded px-2 flex items-center cursor-pointer hover:brightness-125 transition text-xs font-medium z-10"
                      :style="{
                        left: getFossilLeftPct(fossil, period) + '%',
                        width: getFossilWidthPct(fossil, period) + '%',
                        minWidth: '60px',
                        backgroundColor: fossil.color + 'cc',
                        color: '#fff'
                      }">
                      {{ fossil.name }}
                    </div>
                    <div class="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                      {{ period.startMya }} ~ {{ period.endMya }} Ma
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Key Events -->
            <div class="mt-8 grid grid-cols-3 gap-4">
              <div v-for="period in store.periods.filter(p => p.events.length > 0)" :key="period.name + '-ev'"
                class="bg-stone-900 rounded-lg p-3 border border-stone-700">
                <h3 class="font-medium text-sm mb-2" :style="{ color: period.color }">{{ period.name }}</h3>
                <ul class="space-y-1">
                  <li v-for="ev in period.events" :key="ev" class="text-xs text-stone-400 flex items-start gap-1">
                    <span class="text-stone-600 mt-0.5">•</span>{{ ev }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </template>

        <!-- Compare -->
        <template v-else>
          <div class="flex-1 overflow-auto p-6">
            <div class="flex items-center gap-4 mb-6">
              <h2 class="text-lg font-bold text-amber-400">多物种对比分析</h2>
              <p class="text-stone-400 text-sm">从左侧选择最多3个物种进行对比（已选{{ store.compareIds.length }}/3）</p>
            </div>

            <div v-if="store.compareFossils.length === 0" class="text-center text-stone-600 py-12">
              请从左侧列表勾选要对比的化石
            </div>

            <div v-else class="overflow-x-auto">
              <table class="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <th class="text-left py-3 px-4 text-stone-400 border-b border-stone-700">属性</th>
                    <th v-for="fossil in store.compareFossils" :key="fossil.id"
                      class="py-3 px-4 border-b border-stone-700 text-center">
                      <div class="font-bold text-amber-400">{{ fossil.name }}</div>
                      <div class="text-xs text-stone-500 italic">{{ fossil.latinName }}</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in compareRows" :key="row.key" class="border-b border-stone-800 hover:bg-stone-800/30">
                    <td class="py-3 px-4 text-stone-400">{{ row.label }}</td>
                    <td v-for="fossil in store.compareFossils" :key="fossil.id + row.key"
                      class="py-3 px-4 text-center">
                      {{ row.getValue(fossil) }}
                    </td>
                  </tr>
                  <!-- Body length bar chart row -->
                  <tr class="border-b border-stone-800">
                    <td class="py-3 px-4 text-stone-400">体长对比</td>
                    <td v-for="fossil in store.compareFossils" :key="fossil.id + 'bar'" class="py-3 px-4">
                      <div class="flex items-center gap-2">
                        <div class="flex-1 bg-stone-800 rounded-full h-3 overflow-hidden">
                          <div class="h-full rounded-full transition-all"
                            :style="{ width: (fossil.bodyLength / maxBodyLength * 100) + '%', backgroundColor: fossil.color }"/>
                        </div>
                        <span class="text-xs text-stone-400 w-16 text-right">{{ formatLength(fossil.bodyLength) }}</span>
                      </div>
                    </td>
                  </tr>
                  <!-- Taxonomy rows -->
                  <tr v-for="(label, ti) in ['界','门','纲','目','科','属']" :key="'tax'+ti" class="border-b border-stone-800">
                    <td class="py-2 px-4 text-stone-500 text-xs">分类·{{ label }}</td>
                    <td v-for="fossil in store.compareFossils" :key="fossil.id+'t'+ti"
                      class="py-2 px-4 text-center text-xs text-stone-300">
                      {{ fossil.taxonomy[ti] ?? '—' }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </template>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import * as THREE from 'three'
import { useFossilStore } from './store/fossil'
import type { Fossil, Bone, GeologicPeriod } from './types'

const store = useFossilStore()
const canvasRef = ref<HTMLCanvasElement | null>(null)

// ---- Three.js ----
let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let fossilGroup: THREE.Group | null = null
let animId = 0

// Camera control
let isDragging = false
let prevMouse = { x: 0, y: 0 }
let spherical = { theta: 0, phi: Math.PI / 3, radius: 4 }

function initThree() {
  const canvas = canvasRef.value!
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.setSize(canvas.clientWidth, canvas.clientHeight)
  renderer.shadowMap.enabled = true

  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0c0a09)
  scene.fog = new THREE.Fog(0x0c0a09, 8, 20)

  camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
  updateCameraPosition()

  // Lights
  const amb = new THREE.AmbientLight(0xfff8e7, 0.4)
  scene.add(amb)
  const dir = new THREE.DirectionalLight(0xfff8e7, 0.8)
  dir.position.set(3, 5, 3)
  dir.castShadow = true
  scene.add(dir)
  const back = new THREE.DirectionalLight(0x4466aa, 0.3)
  back.position.set(-3, -2, -3)
  scene.add(back)

  // Ground grid
  const grid = new THREE.GridHelper(10, 20, 0x333333, 0x222222)
  grid.position.y = -1.5
  scene.add(grid)

  fossilGroup = new THREE.Group()
  scene.add(fossilGroup)

  animate()
  window.addEventListener('resize', onResize)
}

function animate() {
  animId = requestAnimationFrame(animate)
  if (store.autoRotate && !isDragging) {
    spherical.theta += 0.005
    updateCameraPosition()
  }
  renderer!.render(scene!, camera!)
}

function updateCameraPosition() {
  const { theta, phi, radius } = spherical
  camera!.position.set(
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.cos(theta)
  )
  camera!.lookAt(0, 0.5, 0)
}

function buildFossilMesh(fossil: Fossil) {
  fossilGroup!.clear()
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(fossil.color), roughness: 0.7, metalness: 0.1 })
  const boneMeshes: THREE.Mesh[] = []

  fossil.model.bones.forEach(bone => {
    let geo: THREE.BufferGeometry
    if (bone.shape === 'sphere') geo = new THREE.SphereGeometry(0.15, 16, 16)
    else if (bone.shape === 'cylinder') geo = new THREE.CylinderGeometry(0.05, 0.07, 1, 12)
    else geo = new THREE.BoxGeometry(1, 1, 1)

    const mesh = new THREE.Mesh(geo, mat.clone())
    mesh.position.set(bone.x, bone.y, bone.z)
    mesh.rotation.set(bone.rx, bone.ry, bone.rz)
    mesh.scale.set(bone.sx, bone.sy, bone.sz)
    mesh.castShadow = true
    mesh.receiveShadow = true
    fossilGroup!.add(mesh)
    boneMeshes.push(mesh)
  })

  // Connections as thin cylinders
  const connMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(fossil.color), roughness: 0.9, opacity: 0.6, transparent: true })
  fossil.model.connections.forEach(([a, b]) => {
    const boneA = fossil.model.bones[a]
    const boneB = fossil.model.bones[b]
    if (!boneA || !boneB) return
    const pA = new THREE.Vector3(boneA.x, boneA.y, boneA.z)
    const pB = new THREE.Vector3(boneB.x, boneB.y, boneB.z)
    const dist = pA.distanceTo(pB)
    const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5)
    const dir = new THREE.Vector3().subVectors(pB, pA).normalize()
    const cGeo = new THREE.CylinderGeometry(0.03, 0.03, dist, 6)
    const cMesh = new THREE.Mesh(cGeo, connMat)
    cMesh.position.copy(mid)
    cMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
    fossilGroup!.add(cMesh)
  })
}

function resetCamera() {
  spherical = { theta: 0, phi: Math.PI / 3, radius: 4 }
  updateCameraPosition()
}

function onMouseDown(e: MouseEvent) { isDragging = true; prevMouse = { x: e.clientX, y: e.clientY } }
function onMouseUp() { isDragging = false }
function onMouseMove(e: MouseEvent) {
  if (!isDragging) return
  const dx = e.clientX - prevMouse.x
  const dy = e.clientY - prevMouse.y
  spherical.theta -= dx * 0.01
  spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi + dy * 0.01))
  updateCameraPosition()
  prevMouse = { x: e.clientX, y: e.clientY }
}
function onWheel(e: WheelEvent) {
  spherical.radius = Math.max(1.5, Math.min(12, spherical.radius + e.deltaY * 0.01))
  updateCameraPosition()
}
function onResize() {
  const canvas = canvasRef.value!
  camera!.aspect = canvas.clientWidth / canvas.clientHeight
  camera!.updateProjectionMatrix()
  renderer!.setSize(canvas.clientWidth, canvas.clientHeight)
}

watch(() => store.selectedFossil, (f) => { if (f && fossilGroup) buildFossilMesh(f) })
watch(() => store.viewMode, (m) => { if (m === '3d' && !renderer) { setTimeout(initThree, 50) } })

onMounted(() => {
  store.selectFossil('tyrannosaurus')
  setTimeout(initThree, 50)
})
onUnmounted(() => {
  cancelAnimationFrame(animId)
  renderer?.dispose()
  window.removeEventListener('resize', onResize)
})

// ---- Timeline helpers ----
function getFossilsInPeriod(period: GeologicPeriod) {
  return store.fossils.filter(f => {
    return f.mya <= period.startMya && f.myaEnd >= period.endMya
  })
}
function getFossilLeftPct(fossil: Fossil, period: GeologicPeriod) {
  const span = period.startMya - period.endMya
  return ((period.startMya - fossil.mya) / span) * 80
}
function getFossilWidthPct(fossil: Fossil, period: GeologicPeriod) {
  const span = period.startMya - period.endMya
  return Math.max(5, ((fossil.mya - fossil.myaEnd) / span) * 80)
}

// ---- Compare helpers ----
const maxBodyLength = computed(() =>
  Math.max(...store.compareFossils.map(f => f.bodyLength), 1)
)
const compareRows = [
  { key: 'era', label: '地质时代', getValue: (f: Fossil) => f.era },
  { key: 'period', label: '纪', getValue: (f: Fossil) => f.period },
  { key: 'mya', label: '年代（Ma）', getValue: (f: Fossil) => `${formatMya(f.mya)} ~ ${formatMya(f.myaEnd)}` },
  { key: 'diet', label: '食性', getValue: (f: Fossil) => dietLabel(f.diet) },
  { key: 'env', label: '生境', getValue: (f: Fossil) => envLabel(f.environment) },
  { key: 'loc', label: '发现地', getValue: (f: Fossil) => f.location },
  { key: 'bones', label: '骨骼数', getValue: (f: Fossil) => f.model.bones.length + ' 块' },
]

// ---- Utils ----
function eraColor(era: string) {
  const map: Record<string, string> = { '古生代': '#6DAE9F', '中生代': '#8FBC8F', '新生代': '#F4A460' }
  return map[era] ?? '#888'
}
function formatMya(n: number) { return n >= 1 ? n.toFixed(0) : n.toFixed(3) }
function formatLength(cm: number) {
  return cm >= 100 ? (cm / 100).toFixed(1) + ' m' : cm + ' cm'
}
function dietLabel(d: string) {
  return { carnivore:'肉食', herbivore:'植食', omnivore:'杂食', 'filter-feeder':'滤食', unknown:'未知' }[d] ?? d
}
function envLabel(e: string) {
  return { terrestrial:'陆地', marine:'海洋', aerial:'空中', freshwater:'淡水' }[e] ?? e
}
</script>
