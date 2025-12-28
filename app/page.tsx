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
import { loadSnippets, saveSnippets, updateSnippet, deleteSnippet as deleteSnippetStorage } from "@/lib/storage"

const INITIAL_SNIPPETS: Snippet[] = [
  {
    id: "1",
    title: "Debounce Function",
    language: "JavaScript",
    tags: ["utils", "performance"],
    code: `export function debounce(fn, delay = 300) {
  let t
  return (...args) => {
    clearTimeout(t)
    t = setTimeout(() => fn(...args), delay)
  }
}`,
    createdAt: "2025-10-10",
    favorite: true,
  },
  {
    id: "2",
    title: "SQL: Top Customers",
    language: "SQL",
    tags: ["sql", "reporting"],
    code: `SELECT customer_id, SUM(amount) AS total
FROM payments
GROUP BY customer_id
ORDER BY total DESC
LIMIT 10;`,
    createdAt: "2025-09-30",
  },
  {
    id: "3",
    title: "Fetch with Timeout",
    language: "TypeScript",
    tags: ["network", "timeout"],
    code: `export async function fetchWithTimeout(url: string, ms = 8000) {
  const ctrl = new AbortController()
  const id = setTimeout(() => ctrl.abort(), ms)
  try {
    const res = await fetch(url, { signal: ctrl.signal })
    return res
  } finally {
    clearTimeout(id)
  }
}`,
    createdAt: "2025-08-02",
  },
]

export default function DashboardPage() {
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
    if (stored.length === 0) {
      // Initialize with default snippets if storage is empty
      saveSnippets(INITIAL_SNIPPETS)
      setSnippets(INITIAL_SNIPPETS)
    } else {
      setSnippets(stored)
    }
  }, [])

  const languages = useMemo(() => Array.from(new Set(snippets.map((s) => s.language))).sort(), [snippets])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return snippets.filter((s) => {
      const matchesQuery = !q || s.title.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q))
      const matchesLang = !language || language === "all" || s.language === language
      return matchesQuery && matchesLang
    })
  }, [snippets, query, language])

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
          <div className="space-y-1">
            <h1 className="text-balance text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              My Snippets
            </h1>
            <p className="text-sm text-foreground/70">Manage, search, and reuse your code efficiently.</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/snippets/new">
              <Button className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                Add Snippet
              </Button>
            </Link>
          </div>
        </header>

        <Separator className="my-4 bg-border" />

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
              {snippets.length === 0
                ? "No snippets yet. Create your first snippet!"
                : "No snippets match your filters."}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
