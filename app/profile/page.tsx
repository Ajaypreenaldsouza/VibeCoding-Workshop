"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/app/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { loadProfile, saveProfile, type UserProfile } from "@/lib/profile-storage"
import { Mail, Phone, Github, User, Camera } from "lucide-react"

export default function ProfilePage() {
  const { toast } = useToast()
  const [profile, setProfile] = useState<UserProfile>({
    name: "User",
    email: "user@example.com",
    phone: "+1 (555) 000-0000",
    github: "https://github.com/username",
    profilePic: undefined,
  })
  const [mounted, setMounted] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    setMounted(true)
    const loaded = loadProfile()
    setProfile(loaded)
  }, [])

  function handleSave() {
    saveProfile(profile)
    setIsEditing(false)
    toast({
      title: "Profile updated",
      description: "Your profile has been successfully saved.",
    })
  }

  function handleCancel() {
    const loaded = loadProfile()
    setProfile(loaded)
    setIsEditing(false)
  }

  function handleProfilePicChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 2MB.",
          variant: "destructive",
        })
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfile({ ...profile, profilePic: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  function getInitials(name: string): string {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  if (!mounted) {
    return (
      <div className="grid md:grid-cols-[240px_1fr] min-h-dvh">
        <Sidebar />
        <main className="p-4 md:p-6 flex items-center justify-center">
          <p className="text-foreground/60">Loading...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-[240px_1fr] min-h-dvh">
      <Sidebar />
      <main className="p-4 md:p-6">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <header>
            <h1 className="text-2xl font-semibold text-foreground">Profile</h1>
            <p className="text-sm text-foreground/70 mt-1">Manage your profile information</p>
          </header>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Profile Information</CardTitle>
              <CardDescription className="text-muted-foreground">
                Update your personal details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <Avatar className="w-24 h-24 border-2 border-border">
                    <AvatarImage src={profile.profilePic} alt={profile.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                      {getInitials(profile.name)}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <label
                      htmlFor="profile-pic"
                      className="absolute bottom-0 right-0 p-2 bg-primary text-primary-foreground rounded-full cursor-pointer hover:bg-primary/90 transition-colors"
                    >
                      <Camera className="size-4" />
                      <input
                        id="profile-pic"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleProfilePicChange}
                      />
                    </label>
                  )}
                </div>
                {!isEditing && profile.profilePic && (
                  <p className="text-xs text-muted-foreground">Profile picture</p>
                )}
              </div>

              {/* Name */}
              <div className="grid gap-1.5">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="size-4" />
                  Name
                </Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    placeholder="Your name"
                  />
                ) : (
                  <p className="px-3 py-2 text-foreground">{profile.name}</p>
                )}
              </div>

              {/* Email */}
              <div className="grid gap-1.5">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="size-4" />
                  Email
                </Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    placeholder="your.email@example.com"
                  />
                ) : (
                  <p className="px-3 py-2 text-foreground">{profile.email}</p>
                )}
              </div>

              {/* Phone */}
              <div className="grid gap-1.5">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="size-4" />
                  Phone Number
                </Label>
                {isEditing ? (
                  <Input
                    id="phone"
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    placeholder="+1 (555) 000-0000"
                  />
                ) : (
                  <p className="px-3 py-2 text-foreground">{profile.phone}</p>
                )}
              </div>

              {/* GitHub */}
              <div className="grid gap-1.5">
                <Label htmlFor="github" className="flex items-center gap-2">
                  <Github className="size-4" />
                  GitHub Profile
                </Label>
                {isEditing ? (
                  <Input
                    id="github"
                    type="url"
                    value={profile.github}
                    onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                    className="bg-muted/40 border-border focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    placeholder="https://github.com/username"
                  />
                ) : (
                  <div className="px-3 py-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {profile.github}
                    </a>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-4">
                {isEditing ? (
                  <>
                    <Button
                      onClick={handleSave}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                    >
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleCancel}
                      className="bg-secondary text-secondary-foreground"
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

