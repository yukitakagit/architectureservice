"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Map, User, LogIn } from "lucide-react"
import { cn } from "@/lib/utils"

interface HeaderNavProps {
  isLoggedIn: boolean
}

export function HeaderNav({ isLoggedIn }: HeaderNavProps) {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "建築一覧", icon: Building2 },
    { href: "/map", label: "マップ", icon: Map },
    ...(isLoggedIn
      ? [{ href: "/profile", label: "プロフィール", icon: User }]
      : [{ href: "/auth/login", label: "ログイン", icon: LogIn }]),
  ]

  return (
    <nav className="flex items-center gap-1">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
