import Link from "next/link"
import { Building2, Map, User, LogIn } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { HeaderNav } from "@/components/header-nav"

export async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-foreground" />
          <span className="text-lg font-semibold tracking-tight text-foreground">
            Archi Archive
          </span>
        </Link>

        <HeaderNav isLoggedIn={!!user} />
      </div>
    </header>
  )
}
