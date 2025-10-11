"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

export function SearchFilter({
  query,
  setQuery,
  language,
  setLanguage,
  allLanguages,
  className,
}: {
  query: string
  setQuery: (v: string) => void
  language: string
  setLanguage: (v: string) => void
  allLanguages: string[]
  className?: string
}) {
  return (
    <div className={cn("grid gap-3 md:grid-cols-3", className)}>
      <div className="grid gap-1.5">
        <Label htmlFor="search">Search</Label>
        <Input
          id="search"
          placeholder="Search by title or tags"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>
      <div className="grid gap-1.5">
        <Label>Language</Label>
        <Select value={language} onValueChange={setLanguage}>
          <SelectTrigger className="bg-muted/40 border-border focus:ring-2 focus:ring-primary">
            <SelectValue placeholder="All languages" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All</SelectItem>
            {allLanguages.map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
