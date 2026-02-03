"use client"

import { useState, useTransition } from "react"
import { Check, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toggleVisited } from "@/lib/actions/visited"

interface VisitedButtonProps {
  buildingId: string
  isVisited: boolean
  isLoggedIn: boolean
}

export function VisitedButton({ buildingId, isVisited: initialVisited, isLoggedIn }: VisitedButtonProps) {
  const [isVisited, setIsVisited] = useState(initialVisited)
  const [isPending, startTransition] = useTransition()

  const handleToggle = () => {
    if (!isLoggedIn) {
      window.location.href = "/auth/login"
      return
    }

    startTransition(async () => {
      const result = await toggleVisited(buildingId)
      if (result.visited !== undefined) {
        setIsVisited(result.visited)
      }
    })
  }

  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      variant={isVisited ? "default" : "outline"}
      className={isVisited ? "bg-emerald-500 hover:bg-emerald-600 text-white" : ""}
    >
      {isPending ? (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : isVisited ? (
        <Check className="mr-2 h-4 w-4" />
      ) : (
        <Plus className="mr-2 h-4 w-4" />
      )}
      {isVisited ? "訪問済み" : "訪問済みにする"}
    </Button>
  )
}
