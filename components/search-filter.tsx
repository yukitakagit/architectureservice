"use client"

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

interface SearchFilterProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCountry: string
  onCountryChange: (country: string) => void
  selectedType: string
  onTypeChange: (type: string) => void
  countries: string[]
  buildingTypes: string[]
}

const countryLabels: Record<string, string> = {
  Japan: "日本",
  USA: "アメリカ",
  France: "フランス",
  Spain: "スペイン",
  Germany: "ドイツ",
  UK: "イギリス",
  Italy: "イタリア",
}

export function SearchFilter({
  searchQuery,
  onSearchChange,
  selectedCountry,
  onCountryChange,
  selectedType,
  onTypeChange,
  countries,
  buildingTypes,
}: SearchFilterProps) {
  const hasFilters = searchQuery || selectedCountry !== "all" || selectedType !== "all"

  const clearFilters = () => {
    onSearchChange("")
    onCountryChange("all")
    onTypeChange("all")
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="建築物名、建築家、地名で検索..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Select value={selectedCountry} onValueChange={onCountryChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="国・地域" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">すべての国</SelectItem>
            {countries.map((country) => (
              <SelectItem key={country} value={country}>
                {countryLabels[country] || country}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="建築タイプ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">すべてのタイプ</SelectItem>
            {buildingTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="mr-1 h-4 w-4" />
            クリア
          </Button>
        )}
      </div>
    </div>
  )
}
