"use server"

import { createClient } from "@/lib/supabase/server"
import type { Building } from "@/lib/types"

export async function getBuildings(): Promise<Building[]> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("buildings")
    .select("*")
    .order("name_ja", { ascending: true })
  
  if (error) {
    console.error("Error fetching buildings:", error)
    return []
  }
  
  return data as Building[]
}

export async function getBuildingById(id: string): Promise<Building | null> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("buildings")
    .select("*")
    .eq("id", id)
    .single()
  
  if (error) {
    console.error("Error fetching building:", error)
    return null
  }
  
  return data as Building
}

export async function searchBuildings(query: string): Promise<Building[]> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from("buildings")
    .select("*")
    .or(`name_ja.ilike.%${query}%,name_en.ilike.%${query}%,architect_ja.ilike.%${query}%,architect_en.ilike.%${query}%,location_ja.ilike.%${query}%`)
    .order("name_ja", { ascending: true })
  
  if (error) {
    console.error("Error searching buildings:", error)
    return []
  }
  
  return data as Building[]
}

export async function filterBuildings(filters: {
  country?: string
  buildingType?: string
  architect?: string
  isWorldHeritage?: boolean
}): Promise<Building[]> {
  const supabase = await createClient()
  
  let query = supabase.from("buildings").select("*")
  
  if (filters.country) {
    query = query.eq("country", filters.country)
  }
  
  if (filters.buildingType) {
    query = query.eq("building_type", filters.buildingType)
  }
  
  if (filters.architect) {
    query = query.or(`architect_ja.ilike.%${filters.architect}%,architect_en.ilike.%${filters.architect}%`)
  }
  
  if (filters.isWorldHeritage !== undefined) {
    query = query.eq("is_world_heritage", filters.isWorldHeritage)
  }
  
  const { data, error } = await query.order("name_ja", { ascending: true })
  
  if (error) {
    console.error("Error filtering buildings:", error)
    return []
  }
  
  return data as Building[]
}
