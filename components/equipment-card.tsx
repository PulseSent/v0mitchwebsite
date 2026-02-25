import { Equipment } from '@/lib/equipment'
import Link from 'next/link'

interface EquipmentCardProps {
  equipment: Equipment
}

const conditionColors = {
  new: 'bg-green-100 text-green-800',
  excellent: 'bg-green-50 text-green-700',
  good: 'bg-blue-100 text-blue-800',
  fair: 'bg-yellow-100 text-yellow-800',
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <Link href={`/inventory/${equipment.id}`}>
      <div className="border border-border rounded-sm overflow-hidden bg-white hover:shadow-lg transition-shadow h-full cursor-pointer flex flex-col">
        {/* Image placeholder */}
        <div className="bg-muted h-48 flex items-center justify-center border-b border-border relative overflow-hidden group">
          <div className="text-muted-foreground text-sm absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-secondary">
            {equipment.name}
          </div>
          <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-foreground text-lg leading-tight flex-grow">{equipment.name}</h3>
            <span className={`text-xs font-semibold px-2 py-1 rounded-sm whitespace-nowrap ${conditionColors[equipment.condition]}`}>
              {equipment.condition.charAt(0).toUpperCase() + equipment.condition.slice(1)}
            </span>
          </div>

          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{equipment.description}</p>

          <div className="space-y-1 mb-4 text-sm text-muted-foreground">
            {equipment.year && <p>Year: {equipment.year}</p>}
            {equipment.hours && <p>Hours: {equipment.hours.toLocaleString()}</p>}
          </div>

          <div className="mt-auto border-t border-border pt-3">
            <p className="text-2xl font-bold text-primary">${equipment.price.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
