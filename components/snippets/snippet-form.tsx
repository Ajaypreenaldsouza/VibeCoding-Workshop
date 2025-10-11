"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export type SnippetFormData = {
  title: string
  language: string
  tags: string[]
  code: string
}

const LANGUAGES = ["JavaScript", "TypeScript", "Python", "Go", "Rust", "SQL", "Bash"]

export function SnippetForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Partial<SnippetFormData>
  onSave: (data: SnippetFormData) => void
  onCancel?: () => void
}) {
  const [title, setTitle] = useState(initial?.title ?? "")
  const [language, setLanguage] = useState(initial?.language ?? "")
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "))
  const [code, setCode] = useState(initial?.code ?? "")

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        onSave({
          title,
          language,
          tags: tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          code,
        })
      }}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            placeholder="e.g. Debounce utility"
            required
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Language</Label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="bg-muted/40 border-border focus:ring-2 focus:ring-primary" required>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {LANGUAGES.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="tags">Tags</Label>
        <Input
          id="tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="comma,separated,tags"
          className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="code">Code</Label>
        <Textarea
          id="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="min-h-64 resize-y bg-muted/40 border-border font-mono text-sm leading-relaxed focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          placeholder={"// Paste or write your snippet here\nfunction greet(name) {\n  return `Hello, ${name}`\n}"}
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          Save
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} className="bg-secondary text-secondary-foreground">
          Cancel
        </Button>
      </div>
    </form>
  )
}
