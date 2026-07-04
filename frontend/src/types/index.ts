export interface Fossil {
  id: string
  name: string
  latinName: string
  era: string
  period: string
  mya: number          // Million years ago
  myaEnd: number
  location: string
  description: string
  taxonomy: string[]   // [Kingdom, Phylum, Class, Order, Family, Genus]
  bodyLength: number   // cm
  diet: 'carnivore' | 'herbivore' | 'omnivore' | 'filter-feeder' | 'unknown'
  environment: 'marine' | 'terrestrial' | 'freshwater' | 'aerial'
  model: FossilModel
  color: string        // hex, for 3D rendering
}

export interface FossilModel {
  bones: Bone[]
  connections: [number, number][]
}

export interface Bone {
  id: number
  name: string
  x: number; y: number; z: number
  rx: number; ry: number; rz: number
  sx: number; sy: number; sz: number
  shape: 'box' | 'cylinder' | 'sphere'
  color?: string
}

export interface GeologicPeriod {
  name: string
  era: string
  startMya: number
  endMya: number
  color: string
  events: string[]
}
