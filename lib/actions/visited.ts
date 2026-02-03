"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function toggleVisited(buildingId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "ログインが必要です" }
  }

  // Check if already visited
  const { data: existing } = await supabase
    .from("visited_buildings")
    .select("id")
    .eq("user_id", user.id)
    .eq("building_id", buildingId)
    .single()

  if (existing) {
    // Remove visited
    const { error } = await supabase
      .from("visited_buildings")
      .delete()
      .eq("user_id", user.id)
      .eq("building_id", buildingId)

    if (error) {
      return { error: "エラーが発生しました" }
    }

    revalidatePath("/")
    revalidatePath(`/building/${buildingId}`)
    revalidatePath("/profile")
    return { visited: false }
  } else {
    // Add visited
    const { error } = await supabase.from("visited_buildings").insert({
      user_id: user.id,
      building_id: buildingId,
    })

    if (error) {
      return { error: "エラーが発生しました" }
    }

    revalidatePath("/")
    revalidatePath(`/building/${buildingId}`)
    revalidatePath("/profile")
    return { visited: true }
  }
}

export async function getVisitedBuildings() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return []
  }

  const { data } = await supabase
    .from("visited_buildings")
    .select("building_id")
    .eq("user_id", user.id)

  return data?.map((v) => v.building_id) || []
}
