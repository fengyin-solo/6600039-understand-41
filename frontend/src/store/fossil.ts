import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Fossil, GeologicPeriod } from '../types'
import { FOSSILS, GEOLOGIC_PERIODS } from '../mock/fossils'

export const useFossilStore = defineStore('fossil', () => {
  const fossils = ref<Fossil[]>(FOSSILS)
  const periods = ref<GeologicPeriod[]>(GEOLOGIC_PERIODS)
  const selectedFossil = ref<Fossil | null>(null)
  const filterEra = ref<string>('all')
  const filterEnv = ref<string>('all')
  const viewMode = ref<'3d' | 'timeline' | 'compare'>('3d')
  const compareIds = ref<string[]>([])
  const searchQuery = ref('')
  const autoRotate = ref(true)

  const eras = computed(() => ['all', ...new Set(FOSSILS.map(f => f.era))])
  const environments = computed(() => ['all', 'terrestrial', 'marine', 'aerial', 'freshwater'])

  const filteredFossils = computed(() => {
    return fossils.value.filter(f => {
      const eraOk = filterEra.value === 'all' || f.era === filterEra.value
      const envOk = filterEnv.value === 'all' || f.environment === filterEnv.value
      const queryOk = !searchQuery.value ||
        f.name.includes(searchQuery.value) ||
        f.latinName.toLowerCase().includes(searchQuery.value.toLowerCase())
      return eraOk && envOk && queryOk
    })
  })

  const compareFossils = computed(() =>
    compareIds.value.map(id => fossils.value.find(f => f.id === id)).filter(Boolean) as Fossil[]
  )

  function selectFossil(id: string) {
    selectedFossil.value = fossils.value.find(f => f.id === id) ?? null
  }

  function toggleCompare(id: string) {
    const idx = compareIds.value.indexOf(id)
    if (idx >= 0) {
      compareIds.value.splice(idx, 1)
    } else if (compareIds.value.length < 3) {
      compareIds.value.push(id)
    }
  }

  function getPeriodForFossil(fossil: Fossil): GeologicPeriod | undefined {
    return periods.value.find(p =>
      p.startMya >= fossil.mya && p.endMya <= fossil.myaEnd
      || (fossil.mya <= p.startMya && fossil.myaEnd >= p.endMya)
      || (fossil.mya >= p.endMya && fossil.mya <= p.startMya)
    )
  }

  function getTimelinePosition(mya: number): number {
    const maxMya = 541
    return ((maxMya - mya) / maxMya) * 100
  }

  return {
    fossils, periods, selectedFossil, filterEra, filterEnv,
    viewMode, compareIds, searchQuery, autoRotate,
    eras, environments, filteredFossils, compareFossils,
    selectFossil, toggleCompare, getPeriodForFossil, getTimelinePosition
  }
})
