"use client"

import { useRouter, useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SnippetForm, type SnippetFormData } from "@/components/snippets/snippet-form"
import { getSnippet, updateSnippet } from "@/lib/storage"
import type { Snippet } from "@/components/snippets/snippet-card"
import { useToast } from "@/hooks/use-toast"

export default function EditSnippetPage() {
  const router = useRouter()
  const params = useParams()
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
          description: "The snippet you're trying to edit doesn't exist.",
          variant: "destructive",
        })
        router.push("/")
      }
      setLoading(false)
    }
  }, [params.id, router, toast])

  function handleSave(data: SnippetFormData) {
    if (!snippet) return

    const updated = updateSnippet(snippet.id, {
      title: data.title,
      language: data.language,
      tags: data.tags,
      code: data.code,
    })

    if (updated) {
      toast({
        title: "Snippet updated",
        description: "Your snippet has been successfully updated.",
      })
      router.push("/")
    } else {
      toast({
        title: "Update failed",
        description: "Failed to update the snippet. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <main className="min-h-dvh p-4 md:p-6">
        <Card className="mx-auto w-full max-w-3xl bg-card border-border">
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
    <main className="min-h-dvh p-4 md:p-6 bg-gradient-to-br from-background via-background to-muted/20">
      <Card className="mx-auto w-full max-w-3xl bg-card border-border shadow-xl">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Edit Snippet
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Update your code snippet. Changes will be saved automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SnippetForm
            initial={{
              title: snippet.title,
              language: snippet.language,
              tags: snippet.tags,
              code: snippet.code,
            }}
            onSave={handleSave}
            onCancel={() => router.push("/")}
          />
        </CardContent>
      </Card>
    </main>
  )
}

