"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SnippetForm, type SnippetFormData } from "@/components/snippets/snippet-form"

export default function NewSnippetPage() {
  const router = useRouter()

  function handleSave(data: SnippetFormData) {
    console.log("[v0] Save new snippet", data)
    router.push("/")
  }

  return (
    <main className="min-h-dvh p-4 md:p-6">
      <Card className="mx-auto w-full max-w-3xl bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Add Snippet</CardTitle>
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
