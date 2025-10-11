"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Sidebar } from "@/components/app/sidebar"
import { Button } from "@/components/ui/button"
import { SnippetCard, type Snippet } from "@/components/snippets/snippet-card"
import { SearchFilter } from "@/components/snippets/search-filter"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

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
  const [snippets, setSnippets] = useState<Snippet[]>(INITIAL_SNIPPETS)
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState("")

  const { toast } = useToast()

  const languages = useMemo(() => Array.from(new Set(snippets.map((s) => s.language))).sort(), [snippets])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return snippets.filter((s) => {
      const matchesQuery = !q || s.title.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q))
      const matchesLang = !language || s.language === language
      return matchesQuery && matchesLang
    })
  }, [snippets, query, language])

  function toggleFavorite(id: string) {
    setSnippets((list) => list.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s)))
  }

  function deleteSnippet(id: string) {
    setSnippets((list) => list.filter((s) => s.id !== id))
    toast({ title: "Snippet deleted" })
  }

  return (
    <div className="grid md:grid-cols-[240px_1fr] min-h-dvh">
      <Sidebar />
      <main className="p-4 md:p-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-balance text-xl font-semibold text-foreground">My Snippets</h1>
            <p className="text-sm text-foreground/70">Manage, search, and reuse your code efficiently.</p>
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
              onView={(id) => console.log("[v0] View snippet", id)}
              onEdit={(id) => console.log("[v0] Edit snippet", id)}
            />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-lg border border-dashed border-border p-6 text-center text-foreground/60">
              No snippets match your filters.
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
