import type { Fossil, GeologicPeriod } from '../types'

export const FOSSILS: Fossil[] = [
  {
    id: 'tyrannosaurus',
    name: '霸王龙',
    latinName: 'Tyrannosaurus rex',
    era: '中生代',
    period: '白垩纪晚期',
    mya: 68, myaEnd: 66,
    location: '北美洲',
    description: '史上最著名的大型肉食性恐龙，双足行走，具有强大的咬合力（约57,000牛顿），前肢极度退化。',
    taxonomy: ['动物界', '脊索动物门', '蜥形纲', '兽脚目', '暴龙科', 'Tyrannosaurus'],
    bodyLength: 1200, diet: 'carnivore', environment: 'terrestrial', color: '#8B6914',
    model: {
      bones: [
        { id:0, name:'头骨', x:0, y:2.2, z:0, rx:0, ry:0, rz:0, sx:0.7, sy:0.5, sz:0.6, shape:'box' },
        { id:1, name:'脊柱', x:0, y:1.2, z:0, rx:0.3, ry:0, rz:0, sx:0.35, sy:1.2, sz:0.35, shape:'cylinder' },
        { id:2, name:'骨盆', x:0, y:0.5, z:0, rx:0, ry:0, rz:0, sx:0.6, sy:0.4, sz:0.5, shape:'box' },
        { id:3, name:'左大腿', x:-0.35, y:-0.2, z:0, rx:0.2, ry:0, rz:0.1, sx:0.2, sy:0.7, sz:0.2, shape:'cylinder' },
        { id:4, name:'右大腿', x:0.35, y:-0.2, z:0, rx:0.2, ry:0, rz:-0.1, sx:0.2, sy:0.7, sz:0.2, shape:'cylinder' },
        { id:5, name:'左小腿', x:-0.4, y:-0.9, z:0.1, rx:-0.3, ry:0, rz:0, sx:0.15, sy:0.65, sz:0.15, shape:'cylinder' },
        { id:6, name:'右小腿', x:0.4, y:-0.9, z:0.1, rx:-0.3, ry:0, rz:0, sx:0.15, sy:0.65, sz:0.15, shape:'cylinder' },
        { id:7, name:'尾椎', x:0, y:0.8, z:-0.8, rx:0.4, ry:0, rz:0, sx:0.25, sy:1.4, sz:0.25, shape:'cylinder' },
        { id:8, name:'左前臂', x:-0.3, y:1.4, z:0.15, rx:0.5, ry:0, rz:0.2, sx:0.1, sy:0.35, sz:0.1, shape:'cylinder' },
        { id:9, name:'右前臂', x:0.3, y:1.4, z:0.15, rx:0.5, ry:0, rz:-0.2, sx:0.1, sy:0.35, sz:0.1, shape:'cylinder' },
      ],
      connections: [[0,1],[1,2],[2,3],[2,4],[3,5],[4,6],[2,7],[1,8],[1,9]]
    }
  },
  {
    id: 'triceratops',
    name: '三角龙',
    latinName: 'Triceratops horridus',
    era: '中生代',
    period: '白垩纪晚期',
    mya: 68, myaEnd: 66,
    location: '北美洲',
    description: '著名的角龙类恐龙，头部具有3根角和宽大的骨质颈盾，四足行走，植食性。',
    taxonomy: ['动物界', '脊索动物门', '蜥形纲', '鸟臀目', '角龙科', 'Triceratops'],
    bodyLength: 900, diet: 'herbivore', environment: 'terrestrial', color: '#5C7A3E',
    model: {
      bones: [
        { id:0, name:'头骨+角', x:0, y:1.1, z:0.7, rx:-0.2, ry:0, rz:0, sx:0.9, sy:0.6, sz:0.8, shape:'box' },
        { id:1, name:'颈盾', x:0, y:1.3, z:0.2, rx:0.3, ry:0, rz:0, sx:0.85, sy:0.6, sz:0.15, shape:'box' },
        { id:2, name:'躯干', x:0, y:0.8, z:-0.3, rx:0, ry:0, rz:0, sx:0.75, sy:0.7, sz:1.2, shape:'box' },
        { id:3, name:'左前腿', x:-0.45, y:0.2, z:0.3, rx:0, ry:0, rz:0.05, sx:0.18, sy:0.8, sz:0.18, shape:'cylinder' },
        { id:4, name:'右前腿', x:0.45, y:0.2, z:0.3, rx:0, ry:0, rz:-0.05, sx:0.18, sy:0.8, sz:0.18, shape:'cylinder' },
        { id:5, name:'左后腿', x:-0.42, y:0.2, z:-0.6, rx:0, ry:0, rz:0.05, sx:0.2, sy:0.85, sz:0.2, shape:'cylinder' },
        { id:6, name:'右后腿', x:0.42, y:0.2, z:-0.6, rx:0, ry:0, rz:-0.05, sx:0.2, sy:0.85, sz:0.2, shape:'cylinder' },
        { id:7, name:'尾部', x:0, y:0.75, z:-1.1, rx:0.2, ry:0, rz:0, sx:0.22, sy:0.9, sz:0.22, shape:'cylinder' },
      ],
      connections: [[0,1],[1,2],[2,3],[2,4],[2,5],[2,6],[2,7]]
    }
  },
  {
    id: 'pteranodon',
    name: '翼手龙',
    latinName: 'Pteranodon longiceps',
    era: '中生代',
    period: '白垩纪晚期',
    mya: 86, myaEnd: 84,
    location: '北美洲内陆海',
    description: '大型翼龙，翼展可达7米，具有无牙颌部和向后延伸的冠饰，以鱼类为食。',
    taxonomy: ['动物界', '脊索动物门', '蜥形纲', '翼龙目', '无齿翼龙科', 'Pteranodon'],
    bodyLength: 180, diet: 'carnivore', environment: 'aerial', color: '#B87333',
    model: {
      bones: [
        { id:0, name:'头骨+冠', x:0, y:1.8, z:0, rx:0, ry:0, rz:0, sx:0.25, sy:0.8, sz:0.2, shape:'box' },
        { id:1, name:'颈椎', x:0, y:1.3, z:0, rx:0, ry:0, rz:0, sx:0.12, sy:0.45, sz:0.12, shape:'cylinder' },
        { id:2, name:'躯干', x:0, y:0.9, z:0, rx:0, ry:0, rz:0, sx:0.35, sy:0.45, sz:0.35, shape:'box' },
        { id:3, name:'左翼骨', x:-1.8, y:1.0, z:0, rx:0, ry:0, rz:0.15, sx:0.08, sy:1.7, sz:0.08, shape:'cylinder' },
        { id:4, name:'右翼骨', x:1.8, y:1.0, z:0, rx:0, ry:0, rz:-0.15, sx:0.08, sy:1.7, sz:0.08, shape:'cylinder' },
        { id:5, name:'左翼膜', x:-0.9, y:0.95, z:0, rx:0, ry:0, rz:0.1, sx:0.8, sy:0.05, sz:0.6, shape:'box' },
        { id:6, name:'右翼膜', x:0.9, y:0.95, z:0, rx:0, ry:0, rz:-0.1, sx:0.8, sy:0.05, sz:0.6, shape:'box' },
        { id:7, name:'脚', x:0, y:0.55, z:0.1, rx:0, ry:0, rz:0, sx:0.2, sy:0.2, sz:0.3, shape:'box' },
      ],
      connections: [[0,1],[1,2],[2,3],[2,4],[2,5],[2,6],[2,7]]
    }
  },
  {
    id: 'anomalocaris',
    name: '奇虾',
    latinName: 'Anomalocaris canadensis',
    era: '古生代',
    period: '寒武纪',
    mya: 520, myaEnd: 505,
    location: '加拿大不列颠哥伦比亚',
    description: '寒武纪最大的掠食者之一，体长可达1米，具有复眼和用于捕捉猎物的前附肢，是早期节肢动物的代表。',
    taxonomy: ['动物界', '节肢动物门', '放射齿目', '奇虾科', 'Anomalocaris', '—'],
    bodyLength: 100, diet: 'carnivore', environment: 'marine', color: '#CC7722',
    model: {
      bones: [
        { id:0, name:'头部复眼区', x:0, y:0.4, z:0.5, rx:0, ry:0, rz:0, sx:0.5, sy:0.25, sz:0.3, shape:'box' },
        { id:1, name:'前附肢', x:0, y:0.3, z:0.75, rx:0.3, ry:0, rz:0, sx:0.4, sy:0.12, sz:0.4, shape:'box' },
        { id:2, name:'躯干1', x:0, y:0.3, z:0.2, rx:0, ry:0, rz:0, sx:0.55, sy:0.22, sz:0.4, shape:'box' },
        { id:3, name:'躯干2', x:0, y:0.28, z:-0.2, rx:0, ry:0, rz:0, sx:0.5, sy:0.2, sz:0.4, shape:'box' },
        { id:4, name:'躯干3', x:0, y:0.25, z:-0.6, rx:0, ry:0, rz:0, sx:0.42, sy:0.18, sz:0.4, shape:'box' },
        { id:5, name:'尾扇', x:0, y:0.2, z:-1.0, rx:0, ry:0, rz:0, sx:0.55, sy:0.12, sz:0.2, shape:'box' },
      ],
      connections: [[0,1],[0,2],[2,3],[3,4],[4,5]]
    }
  },
  {
    id: 'dunkleosteus',
    name: '邓氏鱼',
    latinName: 'Dunkleosteus terrelli',
    era: '古生代',
    period: '泥盆纪晚期',
    mya: 385, myaEnd: 359,
    location: '北美洲、欧洲、非洲',
    description: '泥盆纪最大的掠食性鱼类，体长可达8米，头部具有坚硬的骨板，咬合力估计超过5,000牛顿，是古生代顶级海洋掠食者。',
    taxonomy: ['动物界', '脊索动物门', '盾皮鱼纲', '节甲鱼目', '恐鱼科', 'Dunkleosteus'],
    bodyLength: 800, diet: 'carnivore', environment: 'marine', color: '#4A6741',
    model: {
      bones: [
        { id:0, name:'头甲', x:0, y:0, z:0.6, rx:0, ry:0, rz:0, sx:0.85, sy:0.55, sz:0.8, shape:'box' },
        { id:1, name:'胸甲', x:0, y:0, z:0.1, rx:0, ry:0, rz:0, sx:0.8, sy:0.5, sz:0.5, shape:'box' },
        { id:2, name:'躯干', x:0, y:0, z:-0.5, rx:0, ry:0, rz:0, sx:0.6, sy:0.42, sz:1.0, shape:'box' },
        { id:3, name:'尾部', x:0, y:0, z:-1.2, rx:0, ry:0, rz:0, sx:0.35, sy:0.3, sz:0.8, shape:'box' },
        { id:4, name:'背鳍', x:0, y:0.45, z:-0.4, rx:0, ry:0, rz:0, sx:0.08, sy:0.4, sz:0.5, shape:'box' },
        { id:5, name:'尾鳍', x:0, y:0, z:-1.7, rx:0, ry:0, rz:0, sx:0.6, sy:0.5, sz:0.18, shape:'box' },
      ],
      connections: [[0,1],[1,2],[2,3],[3,5],[2,4]]
    }
  },
  {
    id: 'mammoth',
    name: '猛犸象',
    latinName: 'Mammuthus primigenius',
    era: '新生代',
    period: '更新世',
    mya: 0.4, myaEnd: 0.004,
    location: '北半球广泛分布',
    description: '著名的冰河时期大型哺乳动物，具有弯曲的长象牙和厚重的毛发，与早期人类共存，约4000年前灭绝。',
    taxonomy: ['动物界', '脊索动物门', '哺乳纲', '长鼻目', '象科', 'Mammuthus'],
    bodyLength: 480, diet: 'herbivore', environment: 'terrestrial', color: '#8B4513',
    model: {
      bones: [
        { id:0, name:'头骨', x:0, y:2.2, z:0.4, rx:-0.1, ry:0, rz:0, sx:0.75, sy:0.65, sz:0.7, shape:'box' },
        { id:1, name:'左象牙', x:-0.35, y:1.95, z:0.9, rx:0.3, ry:-0.15, rz:0.1, sx:0.08, sy:1.0, sz:0.08, shape:'cylinder' },
        { id:2, name:'右象牙', x:0.35, y:1.95, z:0.9, rx:0.3, ry:0.15, rz:-0.1, sx:0.08, sy:1.0, sz:0.08, shape:'cylinder' },
        { id:3, name:'躯干', x:0, y:1.8, z:-0.2, rx:0, ry:0, rz:0, sx:0.95, sy:1.2, sz:1.4, shape:'box' },
        { id:4, name:'左前腿', x:-0.5, y:0.7, z:0.4, rx:0, ry:0, rz:0, sx:0.22, sy:1.2, sz:0.22, shape:'cylinder' },
        { id:5, name:'右前腿', x:0.5, y:0.7, z:0.4, rx:0, ry:0, rz:0, sx:0.22, sy:1.2, sz:0.22, shape:'cylinder' },
        { id:6, name:'左后腿', x:-0.5, y:0.7, z:-0.7, rx:0, ry:0, rz:0, sx:0.25, sy:1.25, sz:0.25, shape:'cylinder' },
        { id:7, name:'右后腿', x:0.5, y:0.7, z:-0.7, rx:0, ry:0, rz:0, sx:0.25, sy:1.25, sz:0.25, shape:'cylinder' },
      ],
      connections: [[0,1],[0,2],[0,3],[3,4],[3,5],[3,6],[3,7]]
    }
  }
]

export const GEOLOGIC_PERIODS: GeologicPeriod[] = [
  { name:'寒武纪', era:'古生代', startMya:541, endMya:485, color:'#7EC8C8',
    events:['寒武纪大爆发','眼睛进化','三叶虫繁盛'] },
  { name:'奥陶纪', era:'古生代', startMya:485, endMya:444, color:'#6DAE9F',
    events:['无脊椎动物多样化','海洋生态系统完善','奥陶纪末大灭绝'] },
  { name:'志留纪', era:'古生代', startMya:444, endMya:419, color:'#5C9E87',
    events:['陆地植物出现','有颌脊椎动物演化','珊瑚礁发展'] },
  { name:'泥盆纪', era:'古生代', startMya:419, endMya:359, color:'#CD853F',
    events:['鱼类时代','陆地脊椎动物登陆','邓氏鱼繁盛','泥盆纪末大灭绝'] },
  { name:'石炭纪', era:'古生代', startMya:359, endMya:299, color:'#778899',
    events:['巨型昆虫','煤炭森林形成','爬行动物出现'] },
  { name:'二叠纪', era:'古生代', startMya:299, endMya:252, color:'#A0785A',
    events:['单弓动物多样化','泛大陆形成','二叠纪末大灭绝（96%物种灭绝）'] },
  { name:'三叠纪', era:'中生代', startMya:252, endMya:201, color:'#DEB887',
    events:['恐龙起源','哺乳动物祖先出现','翼龙出现'] },
  { name:'侏罗纪', era:'中生代', startMya:201, endMya:145, color:'#6B8E23',
    events:['恐龙霸主地位','鸟类起源','开花植物前身'] },
  { name:'白垩纪', era:'中生代', startMya:145, endMya:66, color:'#8FBC8F',
    events:['开花植物爆发','霸王龙/三角龙','白垩纪末大灭绝（恐龙灭绝）'] },
  { name:'古近纪', era:'新生代', startMya:66, endMya:23, color:'#F4A460',
    events:['哺乳动物多样化','灵长类出现','现代鸟类演化'] },
  { name:'新近纪', era:'新生代', startMya:23, endMya:2.6, color:'#D2B48C',
    events:['草地生态系统扩张','人科出现','冰河时代开始'] },
  { name:'第四纪', era:'新生代', startMya:2.6, endMya:0, color:'#F5DEB3',
    events:['猛犸象繁盛','现代人类演化','末次冰期','全新世文明'] },
]
