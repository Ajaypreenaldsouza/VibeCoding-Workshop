"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Copy, Eye, Pencil, Trash2, Star } from "lucide-react"

export type Snippet = {
  id: string
  title: string
  language: string
  tags: string[]
  code: string
  createdAt: string
  favorite?: boolean
}

export function SnippetCard({
  snippet,
  onView,
  onEdit,
  onDelete,
  onToggleFavorite,
  className,
}: {
  snippet: Snippet
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  onToggleFavorite?: (id: string) => void
  className?: string
}) {
  const { toast } = useToast()
  const [copying, setCopying] = useState(false)

  async function handleCopy() {
    try {
      setCopying(true)
      await navigator.clipboard.writeText(snippet.code)
      toast({ title: "Copied to clipboard!" })
    } finally {
      setCopying(false)
    }
  }

  return (
    <Card className={cn("bg-card border-border", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base text-card-foreground">{snippet.title}</CardTitle>
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="bg-secondary text-secondary-foreground border border-border"
            aria-label={`Language: ${snippet.language}`}
          >
            {snippet.language}
          </Badge>
          <Button
            variant="ghost"
            size="icon"
            aria-label={snippet.favorite ? "Unfavorite" : "Favorite"}
            onClick={() => onToggleFavorite?.(snippet.id)}
            className={cn("hover:text-accent", snippet.favorite ? "text-accent" : "text-foreground/60")}
          >
            <Star className={cn("size-4", snippet.favorite && "fill-accent")} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {snippet.tags.map((t) => (
            <Badge key={t} variant="outline" className="border-border text-foreground/70">
              {t}
            </Badge>
          ))}
          <span className="ml-auto text-xs text-foreground/50">{snippet.createdAt}</span>
        </div>
        <div className="rounded-md bg-muted/40 border border-border">
          <pre className="max-h-48 overflow-x-auto overflow-y-auto p-3 text-xs font-mono leading-relaxed text-foreground/90">
            <code>{snippet.code}</code>
          </pre>
        </div>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  onClick={handleCopy}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                  <Copy className="mr-2 size-4" />
                  {copying ? "Copying..." : "Copy"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Copy to clipboard</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button variant="ghost" onClick={() => onView?.(snippet.id)}>
            <Eye className="mr-2 size-4" />
            View
          </Button>
          <Button variant="ghost" onClick={() => onEdit?.(snippet.id)}>
            <Pencil className="mr-2 size-4" />
            Edit
          </Button>
          <Button
            variant="ghost"
            className="text-destructive hover:text-destructive"
            onClick={() => onDelete?.(snippet.id)}
          >
            <Trash2 className="mr-2 size-4" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
