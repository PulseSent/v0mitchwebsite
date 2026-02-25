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
    name: 'Ditch Witch JT25 Directional Drill',
    category: 'Directional Drills',
    price: 135000,
    condition: 'excellent',
    year: 2021,
    hours: 1200,
    image: 'https://images.ditchwitch.com/is/image/DitchWitch/JT25-hero?wid=800&hei=600&fit=constrain',
    description: 'Compact horizontal directional drill. Perfect for small to medium utility installations and fiber optic lines.',
  },
  {
    id: '2',
    name: 'Vermeer D36x50 Series II Drill',
    category: 'Directional Drills',
    price: 185000,
    condition: 'excellent',
    year: 2020,
    hours: 1850,
    image: 'https://images.vermeer.com/is/image/Vermeer/d36x50sii?wid=800&hei=600&fit=constrain',
    description: 'Mid-size HDD rig with 36 tons thrust and 50 tons pull-back. Ideal for bore diameters up to 4 inches.',
  },
  {
    id: '3',
    name: 'Ditch Witch JT40 Directional Drill',
    category: 'Directional Drills',
    price: 225000,
    condition: 'excellent',
    year: 2019,
    hours: 2400,
    image: 'https://images.ditchwitch.com/is/image/DitchWitch/JT40-specs?wid=800&hei=600&fit=constrain',
    description: 'Production-class drilling system with 40-ton thrust. Handles large-diameter bores up to 6 inches.',
  },
  {
    id: '4',
    name: 'Vermeer D40x55 Series II Drill',
    category: 'Directional Drills',
    price: 245000,
    condition: 'good',
    year: 2018,
    hours: 3200,
    image: 'https://images.vermeer.com/is/image/Vermeer/d40x55sii?wid=800&hei=600&fit=constrain',
    description: 'Heavy-duty drilling rig with 40 tons thrust. Reliable for utility and telecommunications projects.',
  },
  {
    id: '5',
    name: 'Ditch Witch JT9 Compact Drill',
    category: 'Directional Drills',
    price: 95000,
    condition: 'excellent',
    year: 2022,
    hours: 450,
    image: 'https://images.ditchwitch.com/is/image/DitchWitch/JT9-compact?wid=800&hei=600&fit=constrain',
    description: 'Ultra-compact HDD system. Excellent for residential and tight-space installations.',
  },
  {
    id: '6',
    name: 'Vermeer RTX Horizontal Drill',
    category: 'Directional Drills',
    price: 155000,
    condition: 'good',
    year: 2017,
    hours: 4100,
    image: 'https://images.vermeer.com/is/image/Vermeer/rtx-series?wid=800&hei=600&fit=constrain',
    description: 'Versatile RTX series directional drill. Great for general utility boring and small bore work.',
  },
  {
    id: '7',
    name: 'Ditch Witch Backhoe Attachment',
    category: 'Accessories',
    price: 18000,
    condition: 'excellent',
    year: 2021,
    image: 'https://images.ditchwitch.com/is/image/DitchWitch/backhoe-hoe?wid=800&hei=600&fit=constrain',
    description: 'Durable backhoe attachment for boring machine locating. OEM certified.',
  },
  {
    id: '8',
    name: 'Vermeer Drill Power Unit',
    category: 'Accessories',
    price: 45000,
    condition: 'good',
    year: 2019,
    hours: 2800,
    image: 'https://images.vermeer.com/is/image/Vermeer/power-unit-pump?wid=800&hei=600&fit=constrain',
    description: 'Heavy-duty power generation and pump unit compatible with all Vermeer HDD systems.',
  },
  {
    id: '9',
    name: 'Ditch Witch Mud Recycling System',
    category: 'Accessories',
    price: 35000,
    condition: 'excellent',
    year: 2021,
    image: 'https://images.ditchwitch.com/is/image/DitchWitch/mud-system?wid=800&hei=600&fit=constrain',
    description: 'Complete mud recycling system for HDD operations. Reduces environmental impact.',
  },
  {
    id: '10',
    name: 'Vermeer Navigator Drill',
    category: 'Directional Drills',
    price: 175000,
    condition: 'excellent',
    year: 2022,
    hours: 680,
    image: 'https://images.vermeer.com/is/image/Vermeer/navigator-model?wid=800&hei=600&fit=constrain',
    description: 'Latest navigation technology with automated steering. Superior precision and ease of operation.',
  },
]

export const categories = ['All', 'Directional Drills', 'Accessories']

export function getEquipmentByCategory(category: string): Equipment[] {
  if (category === 'All') return equipment
  return equipment.filter((item) => item.category === category)
}
