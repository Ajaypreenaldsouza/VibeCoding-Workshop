/**
 * Local storage utility for snippets
 */

import type { Snippet } from "@/components/snippets/snippet-card"

const STORAGE_KEY = "code-snippets"

export function loadSnippets(): Snippet[] {
  if (typeof window === "undefined") return []
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    return JSON.parse(stored) as Snippet[]
  } catch (error) {
    console.error("Failed to load snippets from storage:", error)
    return []
  }
}

export function saveSnippets(snippets: Snippet[]): void {
  if (typeof window === "undefined") return
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets))
  } catch (error) {
    console.error("Failed to save snippets to storage:", error)
  }
}

export function addSnippet(snippet: Omit<Snippet, "id" | "createdAt">): Snippet {
  const snippets = loadSnippets()
  const newSnippet: Snippet = {
    ...snippet,
    id: Date.now().toString(),
    createdAt: new Date().toISOString().split("T")[0],
  }
  snippets.push(newSnippet)
  saveSnippets(snippets)
  return newSnippet
}

export function updateSnippet(id: string, updates: Partial<Snippet>): Snippet | null {
  const snippets = loadSnippets()
  const index = snippets.findIndex((s) => s.id === id)
  if (index === -1) return null
  
  snippets[index] = { ...snippets[index], ...updates }
  saveSnippets(snippets)
  return snippets[index]
}

export function deleteSnippet(id: string): boolean {
  const snippets = loadSnippets()
  const filtered = snippets.filter((s) => s.id !== id)
  if (filtered.length === snippets.length) return false
  
  saveSnippets(filtered)
  return true
}

export function getSnippet(id: string): Snippet | null {
  const snippets = loadSnippets()
  return snippets.find((s) => s.id === id) || null
}

