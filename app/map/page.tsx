import { Suspense } from "react"
import { Header } from "@/components/header"
import { MapView } from "@/components/map-view"
import { getBuildings } from "@/lib/actions/buildings"
import { createClient } from "@/lib/supabase/server"

interface MapPageProps {
  searchParams: Promise<{
    lat?: string
    lng?: string
    id?: string
  }>
}

export const metadata = {
  title: "マップ | Archi Archive",
  description: "世界の有名建築物を地図上で探索",
}

async function MapContent({ searchParams }: MapPageProps) {
  const params = await searchParams
  const initialLat = params.lat ? parseFloat(params.lat) : undefined
  const initialLng = params.lng ? parseFloat(params.lng) : undefined
  const initialBuildingId = params.id

  const buildings = await getBuildings()
  
  // Get visited buildings for logged in user
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  let visitedIds: string[] = []
  if (user) {
    const { data: visited } = await supabase
      .from("visited_buildings")
      .select("building_id")
      .eq("user_id", user.id)
    visitedIds = visited?.map(v => v.building_id) || []
  }

  return (
    <MapView
      buildings={buildings}
      visitedIds={visitedIds}
      initialLat={initialLat}
      initialLng={initialLng}
      initialBuildingId={initialBuildingId}
    />
  )
}

export default function MapPage({ searchParams }: MapPageProps) {
  return (
    <div className="flex h-screen flex-col bg-background">
      <Header />
      <main className="relative flex-1">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-muted-foreground border-t-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">読み込み中...</p>
              </div>
            </div>
          }
        >
          <MapContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  )
}
