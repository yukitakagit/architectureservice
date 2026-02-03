import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Building } from '@/lib/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getUniqueCountries(buildings: Building[]): string[] {
  const countries = new Set(buildings.map(b => b.country))
  return Array.from(countries).sort()
}

export function getUniqueBuildingTypes(buildings: Building[]): string[] {
  const types = new Set(buildings.filter(b => b.building_type).map(b => b.building_type!))
  return Array.from(types).sort()
}
