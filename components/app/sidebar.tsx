"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Menu } from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        "block rounded-md px-3 py-2 text-sm transition-colors",
        pathname === href
          ? "bg-sidebar-primary/15 text-sidebar-primary"
          : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
      )}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  )

  return (
    <aside className="bg-sidebar border-r border-sidebar-border">
      <div className="md:hidden flex items-center justify-between p-3">
        <Link href="/" className="font-semibold text-sidebar-foreground">
          Snippets
        </Link>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-sidebar-foreground"
        >
          <Menu className="size-5" />
        </Button>
      </div>
      <div className={cn("md:block", open ? "block" : "hidden")}>
        <div className="hidden md:flex items-center gap-2 p-4">
          <div className="h-2 w-2 rounded-full bg-sidebar-primary shadow-[0_0_16px_var(--color-sidebar-primary)]" />
          <span className="font-semibold text-sidebar-foreground">Snippet Manager</span>
        </div>
        <nav className="px-3 pb-3 md:pb-6">
          <NavLink href="/" label="My Snippets" />
          <NavLink href="/snippets/new" label="Add Snippet" />
          <NavLink href="/favorites" label="Favorites" />
          <NavLink href="/profile" label="Profile" />
        </nav>
        <Separator className="bg-sidebar-border" />
        <div className="p-3 text-xs text-sidebar-foreground/50">v0 demo</div>
      </div>
    </aside>
  )
}
