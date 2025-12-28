"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState, useEffect } from "react"
import { Sidebar } from "@/components/app/sidebar"
import { Button } from "@/components/ui/button"
import { SnippetCard, type Snippet } from "@/components/snippets/snippet-card"
import { SearchFilter } from "@/components/snippets/search-filter"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { loadSnippets, updateSnippet, deleteSnippet as deleteSnippetStorage } from "@/lib/storage"

export default function FavoritesPage() {
  const router = useRouter()
  const [snippets, setSnippets] = useState<Snippet[]>([])
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState("")
  const [mounted, setMounted] = useState(false)

  const { toast } = useToast()

  // Load snippets from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const stored = loadSnippets()
    setSnippets(stored)
  }, [])

  // Filter to show only favorites
  const favoriteSnippets = useMemo(() => {
    return snippets.filter((s) => s.favorite === true)
  }, [snippets])

  const languages = useMemo(() => Array.from(new Set(favoriteSnippets.map((s) => s.language))).sort(), [favoriteSnippets])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return favoriteSnippets.filter((s) => {
      const matchesQuery = !q || s.title.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q))
      const matchesLang = !language || language === "all" || s.language === language
      return matchesQuery && matchesLang
    })
  }, [favoriteSnippets, query, language])

  function toggleFavorite(id: string) {
    const updated = updateSnippet(id, { favorite: !snippets.find((s) => s.id === id)?.favorite })
    if (updated) {
      setSnippets(loadSnippets())
      toast({
        title: updated.favorite ? "Added to favorites" : "Removed from favorites",
      })
    }
  }

  function deleteSnippet(id: string) {
    if (deleteSnippetStorage(id)) {
      setSnippets(loadSnippets())
      toast({ title: "Snippet deleted" })
    } else {
      toast({
        title: "Failed to delete snippet",
        variant: "destructive",
      })
    }
  }

  function handleEdit(id: string) {
    router.push(`/snippets/${id}/edit`)
  }

  function handleView(id: string) {
    router.push(`/snippets/${id}`)
  }

  if (!mounted) {
    return (
      <div className="grid md:grid-cols-[240px_1fr] min-h-dvh">
        <Sidebar />
        <main className="p-4 md:p-6 flex items-center justify-center">
          <p className="text-foreground/60">Loading...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-[240px_1fr] min-h-dvh">
      <Sidebar />
      <main className="p-4 md:p-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-balance text-xl font-semibold text-foreground">Favorite Snippets</h1>
            <p className="text-sm text-foreground/70">Your starred code snippets.</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/snippets/new">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                Add Snippet
              </Button>
            </Link>
          </div>
        </header>

        <Separator className="my-4 bg-border" />

        {favoriteSnippets.length > 0 ? (
          <>
            <SearchFilter
              query={query}
              setQuery={setQuery}
              language={language}
              setLanguage={setLanguage}
              allLanguages={languages}
              className="mb-4"
            />

            <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s) => (
                <SnippetCard
                  key={s.id}
                  snippet={s}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deleteSnippet}
                  onView={handleView}
                  onEdit={handleEdit}
                />
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-lg border border-dashed border-border p-6 text-center text-foreground/60">
                  No favorite snippets match your filters.
                </div>
              )}
            </section>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="rounded-lg border border-dashed border-border p-8 text-center max-w-md">
              <p className="text-lg font-medium text-foreground mb-2">No favorites yet</p>
              <p className="text-sm text-foreground/60 mb-4">
                Star snippets you love to find them quickly here.
              </p>
              <Link href="/">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Browse Snippets
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

