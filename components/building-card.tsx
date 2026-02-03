"use client"

import React from "react"

import Image from "next/image"
import Link from "next/link"
import { MapPin, Calendar, User, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Building } from "@/lib/types"

interface BuildingCardProps {
  building: Building
  isVisited?: boolean
}

export function BuildingCard({ building, isVisited = false }: BuildingCardProps) {
  return (
    <Link href={`/building/${building.id}`}>
      <Card className="group h-full overflow-hidden transition-all hover:shadow-lg hover:border-foreground/20">
        <div className="relative aspect-[4/3] overflow-hidden">
          {building.image_url ? (
            <Image
              src={building.image_url || "/placeholder.svg"}
              alt={building.name_ja}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted">
              <Building2 className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {building.is_world_heritage && (
              <Badge variant="default" className="bg-amber-500 text-white hover:bg-amber-600">
                <Award className="mr-1 h-3 w-3" />
                世界遺産
              </Badge>
            )}
            {isVisited && (
              <Badge variant="secondary" className="bg-emerald-500 text-white hover:bg-emerald-600">
                訪問済み
              </Badge>
            )}
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="mb-2 line-clamp-1 text-base font-semibold text-foreground">
            {building.name_ja}
          </h3>
          {building.name_en && (
            <p className="mb-3 line-clamp-1 text-xs text-muted-foreground">
              {building.name_en}
            </p>
          )}
          <div className="space-y-1.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1">{building.architect_ja}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1">{building.location_ja}</span>
            </div>
            {building.completion_year && (
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {building.completion_year}年
                  {building.completion_month && `${building.completion_month}月`}竣工
                </span>
              </div>
            )}
          </div>
          {building.building_type && (
            <Badge variant="outline" className="mt-3 text-xs">
              {building.building_type}
            </Badge>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}

function Building2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  )
}
