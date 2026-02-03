"use client"

import { useState, useMemo } from "react"
import { BuildingCard } from "@/components/building-card"
import { SearchFilter } from "@/components/search-filter"
import type { Building } from "@/lib/types"
import { getUniqueCountries, getUniqueBuildingTypes } from "@/lib/utils"

interface BuildingListProps {
  buildings: Building[]
  visitedIds?: string[]
}

export function BuildingList({ buildings, visitedIds = [] }: BuildingListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCountry, setSelectedCountry] = useState("all")
  const [selectedType, setSelectedType] = useState("all")

  const countries = useMemo(() => getUniqueCountries(buildings), [buildings])
  const buildingTypes = useMemo(() => getUniqueBuildingTypes(buildings), [buildings])

  const filteredBuildings = useMemo(() => {
    return buildings.filter((building) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          building.name_ja.toLowerCase().includes(query) ||
          building.name_en?.toLowerCase().includes(query) ||
          building.architect_ja.toLowerCase().includes(query) ||
          building.architect_en?.toLowerCase().includes(query) ||
          building.location_ja.toLowerCase().includes(query) ||
          building.location_en?.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Country filter
      if (selectedCountry !== "all" && building.country !== selectedCountry) {
        return false
      }

      // Type filter
      if (selectedType !== "all" && building.building_type !== selectedType) {
        return false
      }

      return true
    })
  }, [buildings, searchQuery, selectedCountry, selectedType])

  return (
    <div className="space-y-6">
      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCountry={selectedCountry}
        onCountryChange={setSelectedCountry}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        countries={countries}
        buildingTypes={buildingTypes}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredBuildings.length}件の建築物
        </p>
      </div>

      {filteredBuildings.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBuildings.map((building) => (
            <BuildingCard
              key={building.id}
              building={building}
              isVisited={visitedIds.includes(building.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-lg font-medium text-foreground">
            検索結果が見つかりませんでした
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            検索条件を変更してください
          </p>
        </div>
      )}
    </div>
  )
}
