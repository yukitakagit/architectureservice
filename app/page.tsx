import { Header } from "@/components/header"
import { BuildingList } from "@/components/building-list"
import { getBuildings } from "@/lib/actions/buildings"
import { createClient } from "@/lib/supabase/server"

export default async function HomePage() {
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
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            建築データベース
          </h1>
          <p className="mt-2 text-muted-foreground">
            日本・世界の名建築を探索し、建築の知識を深めましょう
          </p>
        </div>
        <BuildingList buildings={buildings} visitedIds={visitedIds} />
      </main>
    </div>
  )
}
