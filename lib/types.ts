export interface Building {
  id: string
  name_ja: string
  name_en: string | null
  architect_ja: string
  architect_en: string | null
  completion_year: number | null
  completion_month: number | null
  location_ja: string
  location_en: string | null
  country: string
  latitude: number
  longitude: number
  building_type: string | null
  architectural_style: string | null
  description_ja: string | null
  description_en: string | null
  image_url: string | null
  wikipedia_url: string | null
  is_world_heritage: boolean
}

export interface VisitedBuilding {
  id: string
  user_id: string
  building_id: string
  visited_at: string
  notes: string | null
}
