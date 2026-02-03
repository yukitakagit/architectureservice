import { redirect } from "next/navigation"
import Link from "next/link"
import { LogOut, MapPin, Building2 } from "lucide-react"
import { Header } from "@/components/header"
import { BuildingCard } from "@/components/building-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"
import { getBuildings } from "@/lib/actions/buildings"

export const metadata = {
  title: "プロフィール | Archi Archive",
  description: "あなたの訪問履歴",
}

export default async function ProfilePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get all buildings from database
  const allBuildings = await getBuildings()

  // Get visited buildings
  const { data: visitedData } = await supabase
    .from("visited_buildings")
    .select("building_id, visited_at")
    .eq("user_id", user.id)
    .order("visited_at", { ascending: false })

  const visitedIds = visitedData?.map((v) => v.building_id) || []
  const visitedBuildings = allBuildings.filter((b) => visitedIds.includes(b.id))

  const signOut = async () => {
    "use server"
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              プロフィール
            </h1>
            <p className="mt-2 text-muted-foreground">{user.email}</p>
          </div>
          <form action={signOut}>
            <Button variant="outline" type="submit">
              <LogOut className="mr-2 h-4 w-4" />
              ログアウト
            </Button>
          </form>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                訪問した建築物
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {visitedBuildings.length}
              </div>
              <p className="text-xs text-muted-foreground">
                / {allBuildings.length} 件
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                訪問した国
              </CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {[...new Set(visitedBuildings.map((b) => b.country))].length}
              </div>
              <p className="text-xs text-muted-foreground">
                / {[...new Set(allBuildings.map((b) => b.country))].length} 国
              </p>
            </CardContent>
          </Card>

          <Card className="sm:col-span-2 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                達成率
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {allBuildings.length > 0 ? Math.round((visitedBuildings.length / allBuildings.length) * 100) : 0}%
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-emerald-500 transition-all"
                  style={{
                    width: `${allBuildings.length > 0 ? (visitedBuildings.length / allBuildings.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Visited Buildings */}
        <div>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            訪問した建築物
          </h2>
          {visitedBuildings.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visitedBuildings.map((building) => (
                <BuildingCard
                  key={building.id}
                  building={building}
                  isVisited={true}
                />
              ))}
            </div>
          ) : (
            <Card className="py-12">
              <CardContent className="text-center">
                <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium text-foreground">
                  まだ訪問した建築物がありません
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  建築物を探索して、訪問履歴を記録しましょう
                </p>
                <div className="mt-6">
                  <Link href="/">
                    <Button>建築物を探す</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
