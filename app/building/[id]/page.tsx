import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  User,
  Award,
  ExternalLink,
  Building2,
  Compass,
  Palette,
} from "lucide-react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { VisitedButton } from "@/components/visited-button"
import { getBuildingById } from "@/lib/actions/buildings"
import { createClient } from "@/lib/supabase/server"

interface BuildingDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: BuildingDetailPageProps) {
  const { id } = await params
  const building = await getBuildingById(id)
  if (!building) {
    return { title: "建築物が見つかりません" }
  }
  return {
    title: `${building.name_ja} | Archi Archive`,
    description: building.description_ja || `${building.architect_ja}による${building.name_ja}`,
  }
}

export default async function BuildingDetailPage({ params }: BuildingDetailPageProps) {
  const { id } = await params
  const building = await getBuildingById(id)

  if (!building) {
    notFound()
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  let isVisited = false
  if (user) {
    const { data } = await supabase
      .from("visited_buildings")
      .select("id")
      .eq("user_id", user.id)
      .eq("building_id", id)
      .single()
    isVisited = !!data
  }

  const countryLabels: Record<string, string> = {
    Japan: "日本",
    USA: "アメリカ",
    France: "フランス",
    Spain: "スペイン",
    Germany: "ドイツ",
    UK: "イギリス",
    Italy: "イタリア",
    Australia: "オーストラリア",
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              一覧に戻る
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
              {building.image_url ? (
                <Image
                  src={building.image_url || "/placeholder.svg"}
                  alt={building.name_ja}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted">
                  <Building2 className="h-16 w-16 text-muted-foreground" />
                </div>
              )}
              {building.is_world_heritage && (
                <Badge className="absolute top-4 left-4 bg-amber-500 text-white hover:bg-amber-600">
                  <Award className="mr-1 h-3 w-3" />
                  世界遺産
                </Badge>
              )}
            </div>

            {/* Map Embed */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Compass className="h-4 w-4" />
                  所在地
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="aspect-video overflow-hidden rounded-md border border-border">
                  <iframe
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${building.longitude - 0.01}%2C${building.latitude - 0.01}%2C${building.longitude + 0.01}%2C${building.latitude + 0.01}&layer=mapnik&marker=${building.latitude}%2C${building.longitude}`}
                    className="h-full w-full"
                    title={`${building.name_ja}の地図`}
                  />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {building.location_ja}
                </p>
                {building.location_en && (
                  <p className="text-xs text-muted-foreground">
                    {building.location_en}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
                    {building.name_ja}
                  </h1>
                  {building.name_en && (
                    <p className="mt-1 text-lg text-muted-foreground">
                      {building.name_en}
                    </p>
                  )}
                </div>
                <VisitedButton
                  buildingId={building.id}
                  isVisited={isVisited}
                  isLoggedIn={!!user}
                />
              </div>
            </div>

            <Separator />

            {/* Basic Info */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    建築家
                  </p>
                  <p className="font-medium text-foreground">{building.architect_ja}</p>
                  {building.architect_en && (
                    <p className="text-sm text-muted-foreground">{building.architect_en}</p>
                  )}
                </div>
              </div>

              {building.completion_year && (
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      竣工年
                    </p>
                    <p className="font-medium text-foreground">
                      {building.completion_year}年
                      {building.completion_month && `${building.completion_month}月`}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    国・地域
                  </p>
                  <p className="font-medium text-foreground">
                    {countryLabels[building.country] || building.country}
                  </p>
                </div>
              </div>

              {building.building_type && (
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      建築タイプ
                    </p>
                    <p className="font-medium text-foreground">{building.building_type}</p>
                  </div>
                </div>
              )}
            </div>

            {building.architectural_style && (
              <div className="flex items-start gap-3">
                <Palette className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    建築様式
                  </p>
                  <p className="font-medium text-foreground">{building.architectural_style}</p>
                </div>
              </div>
            )}

            <Separator />

            {/* Description */}
            {building.description_ja && (
              <div>
                <h2 className="mb-3 text-lg font-semibold text-foreground">概要</h2>
                <p className="leading-relaxed text-muted-foreground">
                  {building.description_ja}
                </p>
                {building.description_en && (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
                    {building.description_en}
                  </p>
                )}
              </div>
            )}

            {/* External Links */}
            {building.wikipedia_url && (
              <div className="pt-2">
                <a
                  href={building.wikipedia_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  Wikipediaで詳しく見る
                </a>
              </div>
            )}

            {/* Coordinates */}
            <Card className="bg-muted/50">
              <CardContent className="py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      座標
                    </p>
                    <p className="font-mono text-sm text-foreground">
                      {building.latitude.toFixed(4)}, {building.longitude.toFixed(4)}
                    </p>
                  </div>
                  <Link href={`/map?lat=${building.latitude}&lng=${building.longitude}&id=${building.id}`}>
                    <Button variant="outline" size="sm">
                      <MapPin className="mr-2 h-4 w-4" />
                      マップで見る
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
