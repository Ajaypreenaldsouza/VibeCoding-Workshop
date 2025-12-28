"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { detectLanguage } from "@/lib/language-detector"

export type SnippetFormData = {
  title: string
  language: string
  tags: string[]
  code: string
}

const LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Go",
  "Rust",
  "SQL",
  "Bash",
  "Java",
  "C",
  "C++",
  "HTML",
  "CSS",
  "JSON",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
]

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
  const [autoDetected, setAutoDetected] = useState(false)
  const [userChangedLanguage, setUserChangedLanguage] = useState(!!initial?.language)

  // Auto-detect language when code changes (only if user hasn't manually selected a language)
  useEffect(() => {
    if (code && code.trim().length > 10 && !userChangedLanguage) {
      const detected = detectLanguage(code)
      if (detected) {
        setLanguage(detected)
        setAutoDetected(true)
      }
    }
  }, [code, userChangedLanguage])

  // Reset auto-detection flag when language is manually changed
  const handleLanguageChange = (value: string) => {
    setLanguage(value)
    setUserChangedLanguage(true)
    setAutoDetected(false)
  }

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
          <Label className="flex items-center gap-2">
            Language
            {autoDetected && (
              <span className="text-xs text-primary font-medium animate-pulse">Auto-detected</span>
            )}
          </Label>
          <Select value={language} onValueChange={handleLanguageChange} required>
            <SelectTrigger className="bg-muted/40 border-border focus:ring-2 focus:ring-primary transition-all">
              <SelectValue placeholder="Auto-detect or select language" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {LANGUAGES.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {code && !language && code.trim().length > 0 && (
            <p className="text-xs text-muted-foreground animate-pulse">
              Detecting language...
            </p>
          )}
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
          className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          Save
        </Button>
        <Button 
          type="button" 
          variant="secondary" 
          onClick={onCancel} 
          className="bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all duration-200 hover:scale-105"
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
