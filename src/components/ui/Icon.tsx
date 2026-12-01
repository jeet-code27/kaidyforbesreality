import {
  Bath,
  BedDouble,
  Building2,
  Calculator,
  Car,
  ChartLine,
  ClipboardList,
  CookingPot,
  Droplets,
  Flame,
  House,
  KeyRound,
  Refrigerator,
  Search,
  Sparkles,
  Zap,
  type LucideProps,
} from "lucide-react"

const ICONS = {
  house: House,
  bed: BedDouble,
  bath: Bath,
  chart: ChartLine,
  search: Search,
  building: Building2,
  key: KeyRound,
  clipboard: ClipboardList,
  calculator: Calculator,
  sparkles: Sparkles,
  car: Car,
  fridge: Refrigerator,
  stove: CookingPot,
  water: Droplets,
  flame: Flame,
  zap: Zap,
}

export type IconName = keyof typeof ICONS

/** Maps the string icon names used in content.ts to lucide components. */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = ICONS[name as IconName] ?? House
  return <Cmp aria-hidden {...props} />
}
