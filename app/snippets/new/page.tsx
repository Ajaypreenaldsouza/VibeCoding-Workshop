"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SnippetForm, type SnippetFormData } from "@/components/snippets/snippet-form"
import { addSnippet } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"

export default function NewSnippetPage() {
  const router = useRouter()
  const { toast } = useToast()

  function handleSave(data: SnippetFormData) {
    const snippet = addSnippet({
      title: data.title,
      language: data.language,
      tags: data.tags,
      code: data.code,
      favorite: false,
    })
    
    toast({
      title: "Snippet created",
      description: "Your snippet has been successfully saved.",
    })
    
    router.push("/")
  }

  return (
    <main className="min-h-dvh p-4 md:p-6 bg-gradient-to-br from-background via-background to-muted/20">
      <Card className="mx-auto w-full max-w-3xl bg-card border-border shadow-xl">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Add Snippet
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Create a new code snippet. Use tags to organize.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SnippetForm onSave={handleSave} onCancel={() => history.back()} />
        </CardContent>
      </Card>
    </main>
  )
}
