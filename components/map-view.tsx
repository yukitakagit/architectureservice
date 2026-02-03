"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { X, ExternalLink, MapPin, User, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Building } from "@/lib/types"
import L from "leaflet"

interface MapViewProps {
  buildings: Building[]
  visitedIds?: string[]
  initialLat?: number
  initialLng?: number
  initialBuildingId?: string
}

export function MapView({
  buildings,
  visitedIds = [],
  initialLat,
  initialLng,
  initialBuildingId,
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(
    initialBuildingId ? buildings.find((b) => b.id === initialBuildingId) || null : null
  )
  const [isLoaded, setIsLoaded] = useState(false)

  const createMap = useCallback(() => {
    if (!mapRef.current || !L || mapInstanceRef.current) return

    // Default center: Japan
    const defaultLat = initialLat ?? 36.2048
    const defaultLng = initialLng ?? 138.2529
    const defaultZoom = initialLat && initialLng ? 15 : 5

    const map = L.map(mapRef.current, {
      center: [defaultLat, defaultLng],
      zoom: defaultZoom,
      scrollWheelZoom: true,
    })

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    // Custom icon
    const createIcon = (isVisited: boolean, isWorldHeritage: boolean) => {
      let color = "#1f2937" // default dark
      if (isWorldHeritage) color = "#f59e0b" // amber
      else if (isVisited) color = "#10b981" // emerald

      return L.divIcon({
        className: "custom-marker",
        html: `
          <div style="
            width: 32px;
            height: 32px;
            background: ${color};
            border: 3px solid white;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <svg style="transform: rotate(45deg); width: 14px; height: 14px; color: white;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
              <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
              <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
              <path d="M10 6h4"/>
              <path d="M10 10h4"/>
              <path d="M10 14h4"/>
              <path d="M10 18h4"/>
            </svg>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      })
    }

    // Add markers
    buildings.forEach((building) => {
      const isVisited = visitedIds.includes(building.id)
      const marker = L.marker([building.latitude, building.longitude], {
        icon: createIcon(isVisited, building.is_world_heritage),
      }).addTo(map)

      marker.on("click", () => {
        setSelectedBuilding(building)
        map.setView([building.latitude, building.longitude], 15, { animate: true })
      })

      markersRef.current.push(marker)
    })

    mapInstanceRef.current = map
    setIsLoaded(true)

    // If initial building, fly to it
    if (initialBuildingId) {
      const building = buildings.find((b) => b.id === initialBuildingId)
      if (building) {
        setTimeout(() => {
          map.setView([building.latitude, building.longitude], 15, { animate: true })
        }, 500)
      }
    }
  }, [buildings, visitedIds, initialLat, initialLng, initialBuildingId])

  useEffect(() => {
    // Load Leaflet CSS
    const cssLink = document.createElement("link")
    cssLink.rel = "stylesheet"
    cssLink.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    document.head.appendChild(cssLink)

    // Load Leaflet JS
    const script = document.createElement("script")
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
    script.onload = () => {
      createMap()
    }
    document.body.appendChild(script)

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      markersRef.current = []
    }
  }, [createMap])

  const flyToBuilding = (building: Building) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([building.latitude, building.longitude], 15, { animate: true })
      setSelectedBuilding(building)
    }
  }

  return (
    <div className="relative h-full w-full">
      <div ref={mapRef} className="h-full w-full" />

      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-muted-foreground border-t-foreground" />
            <p className="mt-4 text-sm text-muted-foreground">マップを読み込んでいます...</p>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000]">
        <Card className="bg-background/95 backdrop-blur">
          <CardContent className="p-3">
            <p className="mb-2 text-xs font-medium text-foreground">凡例</p>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-foreground" />
                <span>建築物</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-amber-500" />
                <span>世界遺産</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
                <span>訪問済み</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Building Info Panel */}
      {selectedBuilding && (
        <div className="absolute top-4 right-4 z-[1000] w-80">
          <Card className="bg-background/95 backdrop-blur">
            <CardContent className="p-4">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex-1 pr-2">
                  <h3 className="font-semibold text-foreground line-clamp-2">
                    {selectedBuilding.name_ja}
                  </h3>
                  {selectedBuilding.name_en && (
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                      {selectedBuilding.name_en}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0"
                  onClick={() => setSelectedBuilding(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="mb-3 flex flex-wrap gap-1">
                {selectedBuilding.is_world_heritage && (
                  <Badge className="bg-amber-500 text-white text-xs">世界遺産</Badge>
                )}
                {visitedIds.includes(selectedBuilding.id) && (
                  <Badge className="bg-emerald-500 text-white text-xs">訪問済み</Badge>
                )}
                {selectedBuilding.building_type && (
                  <Badge variant="outline" className="text-xs">
                    {selectedBuilding.building_type}
                  </Badge>
                )}
              </div>

              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  <span>{selectedBuilding.architect_ja}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="line-clamp-1">{selectedBuilding.location_ja}</span>
                </div>
                {selectedBuilding.completion_year && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{selectedBuilding.completion_year}年竣工</span>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <Link href={`/building/${selectedBuilding.id}`}>
                  <Button size="sm" className="w-full">
                    <ExternalLink className="mr-2 h-3.5 w-3.5" />
                    詳細を見る
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Building List Sidebar (collapsible on mobile) */}
      <div className="absolute top-4 left-4 z-[1000] hidden lg:block">
        <Card className="h-[calc(100vh-12rem)] w-72 overflow-hidden bg-background/95 backdrop-blur">
          <CardContent className="h-full overflow-y-auto p-3">
            <p className="mb-3 text-sm font-medium text-foreground">
              建築物一覧 ({buildings.length}件)
            </p>
            <div className="space-y-2">
              {buildings.map((building) => (
                <button
                  key={building.id}
                  onClick={() => flyToBuilding(building)}
                  className={`w-full rounded-md border p-2 text-left transition-colors hover:bg-muted ${
                    selectedBuilding?.id === building.id
                      ? "border-foreground bg-muted"
                      : "border-border"
                  }`}
                >
                  <p className="text-sm font-medium text-foreground line-clamp-1">
                    {building.name_ja}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {building.architect_ja}
                  </p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
