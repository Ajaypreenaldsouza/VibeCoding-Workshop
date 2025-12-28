"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getSnippet } from "@/lib/storage"
import type { Snippet } from "@/components/snippets/snippet-card"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Copy } from "lucide-react"

export default function ViewSnippetPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [snippet, setSnippet] = useState<Snippet | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id && typeof params.id === "string") {
      const found = getSnippet(params.id)
      if (found) {
        setSnippet(found)
      } else {
        toast({
          title: "Snippet not found",
          description: "The snippet you're looking for doesn't exist.",
          variant: "destructive",
        })
        router.push("/")
      }
      setLoading(false)
    }
  }, [params.id, router, toast])

  async function handleCopy() {
    if (!snippet) return
    try {
      await navigator.clipboard.writeText(snippet.code)
      toast({ title: "Copied to clipboard!" })
    } catch (error) {
      toast({
        title: "Failed to copy",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <main className="min-h-dvh p-4 md:p-6">
        <Card className="mx-auto w-full max-w-4xl bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Loading...</CardTitle>
          </CardHeader>
        </Card>
      </main>
    )
  }

  if (!snippet) {
    return null
  }

  return (
    <main className="min-h-dvh p-4 md:p-6">
      <div className="mx-auto w-full max-w-4xl space-y-4">
        <Button
          variant="ghost"
          onClick={() => router.push("/")}
          className="mb-4 hover:bg-accent"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to Snippets
        </Button>

        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-2xl text-card-foreground">{snippet.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Created on {snippet.createdAt}
                </CardDescription>
              </div>
              <Badge
                variant="secondary"
                className="bg-secondary text-secondary-foreground border border-border"
              >
                {snippet.language}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {snippet.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="border-border text-foreground/70">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-md bg-muted/40 border border-border">
              <div className="flex items-center justify-between p-2 border-b border-border">
                <span className="text-xs text-foreground/60 font-mono">{snippet.language}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="h-7 hover:bg-accent"
                >
                  <Copy className="mr-2 size-3" />
                  Copy
                </Button>
              </div>
              <pre className="max-h-[600px] overflow-x-auto overflow-y-auto p-4 text-sm font-mono leading-relaxed text-foreground/90">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

