"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Copy, Eye, Pencil, Trash2, Star, Share2, Mail, Github, Link as LinkIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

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

  function handleShareEmail() {
    const subject = encodeURIComponent(`Code Snippet: ${snippet.title}`)
    const body = encodeURIComponent(
      `Check out this ${snippet.language} code snippet:\n\n${snippet.title}\n\n${snippet.code}\n\nTags: ${snippet.tags.join(", ")}`
    )
    window.location.href = `mailto:?subject=${subject}&body=${body}`
    toast({ title: "Opening email client..." })
  }

  function handleShareGithub() {
    // Create a GitHub Gist URL (user will need to manually create the gist)
    const gistUrl = `https://gist.github.com/`
    window.open(gistUrl, "_blank")
    toast({
      title: "GitHub Gist",
      description: "Create a new gist and paste your code there.",
    })
  }

  async function handleShareLink() {
    try {
      const url = `${window.location.origin}/snippets/${snippet.id}`
      await navigator.clipboard.writeText(url)
      toast({ title: "Link copied to clipboard!" })
    } catch (error) {
      toast({
        title: "Failed to copy link",
        variant: "destructive",
      })
    }
  }

  return (
    <Card className={cn("bg-card border-border transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.02] hover:border-primary/20", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base text-card-foreground font-semibold">{snippet.title}</CardTitle>
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="bg-gradient-to-r from-primary/20 to-primary/10 text-primary border-primary/30 font-medium"
            aria-label={`Language: ${snippet.language}`}
          >
            {snippet.language}
          </Badge>
          <Button
            variant="ghost"
            size="icon"
            aria-label={snippet.favorite ? "Unfavorite" : "Favorite"}
            onClick={() => onToggleFavorite?.(snippet.id)}
            className={cn(
              "transition-all duration-200 hover:scale-110",
              snippet.favorite ? "text-yellow-500 hover:text-yellow-600" : "text-foreground/60 hover:text-yellow-500"
            )}
          >
            <Star className={cn("size-4 transition-all duration-200", snippet.favorite && "fill-yellow-500")} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {snippet.tags.map((t) => (
            <Badge key={t} variant="outline" className="border-border text-foreground/70 hover:bg-primary/10 transition-colors">
              {t}
            </Badge>
          ))}
          <span className="ml-auto text-xs text-foreground/50">{snippet.createdAt}</span>
        </div>
        <div className="rounded-md bg-gradient-to-br from-muted/60 to-muted/40 border border-border/50 overflow-hidden">
          <pre className="max-h-48 overflow-x-auto overflow-y-auto p-3 text-xs font-mono leading-relaxed text-foreground/90">
            <code>{snippet.code}</code>
          </pre>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  onClick={handleCopy}
                  className="bg-gradient-to-r from-primary/10 to-primary/5 text-primary hover:from-primary/20 hover:to-primary/10 transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                  <Copy className={cn("mr-2 size-4 transition-transform", copying && "animate-pulse")} />
                  {copying ? "Copying..." : "Copy"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Copy to clipboard</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="hover:bg-accent transition-all duration-200 hover:scale-105">
                <Share2 className="mr-2 size-4" />
                Share
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-border shadow-lg">
              <DropdownMenuItem onClick={handleShareEmail} className="cursor-pointer hover:bg-primary/10 transition-colors">
                <Mail className="mr-2 size-4" />
                Share via Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleShareGithub} className="cursor-pointer hover:bg-primary/10 transition-colors">
                <Github className="mr-2 size-4" />
                Share via GitHub
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleShareLink} className="cursor-pointer hover:bg-primary/10 transition-colors">
                <LinkIcon className="mr-2 size-4" />
                Copy Link
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" onClick={() => onView?.(snippet.id)} className="hover:bg-accent transition-all duration-200 hover:scale-105">
            <Eye className="mr-2 size-4" />
            View
          </Button>
          <Button variant="ghost" onClick={() => onEdit?.(snippet.id)} className="hover:bg-accent transition-all duration-200 hover:scale-105">
            <Pencil className="mr-2 size-4" />
            Edit
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200 hover:scale-105"
              >
                <Trash2 className="mr-2 size-4" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-card border-border">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Snippet?</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete "{snippet.title}"? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete?.(snippet.id)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  )
}
