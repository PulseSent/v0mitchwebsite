export interface Equipment {
  id: string
  name: string
  category: string
  price: number
  condition: 'new' | 'excellent' | 'good' | 'fair'
  year?: number
  hours?: number
  image: string
  description: string
}

export const equipment: Equipment[] = [
  {
    id: '1',
    name: 'Caterpillar 320 Excavator',
    category: 'Excavators',
    price: 45000,
    condition: 'excellent',
    year: 2019,
    hours: 3200,
    image: '/images/excavator.jpg',
    description: 'Well-maintained 320 excavator with full hydraulic package and new undercarriage.',
  },
  {
    id: '2',
    name: 'Komatsu PC200 Excavator',
    category: 'Excavators',
    price: 38000,
    condition: 'good',
    year: 2017,
    hours: 5400,
    image: '/images/excavator2.jpg',
    description: 'Reliable PC200 with excellent digging bucket and auxiliary hydraulics.',
  },
  {
    id: '3',
    name: 'John Deere 950K Wheel Loader',
    category: 'Loaders',
    price: 52000,
    condition: 'excellent',
    year: 2020,
    hours: 2100,
    image: '/images/loader.jpg',
    description: 'Heavy-duty wheel loader with 6.8 cubic yard bucket. Excellent for site work.',
  },
  {
    id: '4',
    name: 'Caterpillar 950F Wheel Loader',
    category: 'Loaders',
    price: 42000,
    condition: 'good',
    year: 2018,
    hours: 4800,
    image: '/images/loader2.jpg',
    description: 'Powerful loader perfect for quarries and construction sites.',
  },
  {
    id: '5',
    name: 'LIEBHERR LTM 1100-4.2 Mobile Crane',
    category: 'Cranes',
    price: 125000,
    condition: 'excellent',
    year: 2019,
    image: '/images/crane.jpg',
    description: '100-ton capacity mobile crane with full hydraulic controls and modern safety features.',
  },
  {
    id: '6',
    name: 'Volvo A40G Articulated Haul Truck',
    category: 'Haul Trucks',
    price: 85000,
    condition: 'good',
    year: 2016,
    hours: 6500,
    image: '/images/haul-truck.jpg',
    description: 'Articulated truck with 40-ton payload capacity. Perfect for mining and quarrying.',
  },
  {
    id: '7',
    name: 'Doosan DX380 Excavator',
    category: 'Excavators',
    price: 48000,
    condition: 'excellent',
    year: 2020,
    hours: 1800,
    image: '/images/excavator3.jpg',
    description: 'Top-of-the-line 38-ton excavator with advanced engine technology.',
  },
  {
    id: '8',
    name: 'Bobcat S590 Skid Steer Loader',
    category: 'Loaders',
    price: 28000,
    condition: 'good',
    year: 2019,
    hours: 2200,
    image: '/images/skid-loader.jpg',
    description: 'Compact loader ideal for tight spaces. 90 HP with quick coupler system.',
  },
  {
    id: '9',
    name: 'Sany SY500H Excavator',
    category: 'Excavators',
    price: 51000,
    condition: 'excellent',
    year: 2021,
    hours: 890,
    image: '/images/excavator4.jpg',
    description: 'Latest model 50-ton excavator with fuel-efficient engine and advanced controls.',
  },
  {
    id: '10',
    name: 'Hitachi EX8000 Mining Excavator',
    category: 'Excavators',
    price: 180000,
    condition: 'fair',
    year: 2012,
    hours: 18500,
    image: '/images/mining-excavator.jpg',
    description: 'Large-scale 800-ton mining excavator. Industrial grade for heavy-duty operations.',
  },
]

export const categories = ['All', 'Excavators', 'Loaders', 'Cranes', 'Haul Trucks']

export function getEquipmentByCategory(category: string): Equipment[] {
  if (category === 'All') return equipment
  return equipment.filter((item) => item.category === category)
}
