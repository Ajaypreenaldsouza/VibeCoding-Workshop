/**
 * Local storage utility for user profile
 */

export type UserProfile = {
  name: string
  email: string
  phone: string
  github: string
  profilePic?: string
}

const PROFILE_STORAGE_KEY = "user-profile"

const DEFAULT_PROFILE: UserProfile = {
  name: "User",
  email: "user@example.com",
  phone: "+1 (555) 000-0000",
  github: "https://github.com/username",
  profilePic: undefined,
}

export function loadProfile(): UserProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE

  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!stored) {
      // Initialize with default profile
      saveProfile(DEFAULT_PROFILE)
      return DEFAULT_PROFILE
    }
    return JSON.parse(stored) as UserProfile
  } catch (error) {
    console.error("Failed to load profile from storage:", error)
    return DEFAULT_PROFILE
  }
}

export function saveProfile(profile: UserProfile): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
  } catch (error) {
    console.error("Failed to save profile to storage:", error)
  }
}

export function updateProfile(updates: Partial<UserProfile>): UserProfile {
  const current = loadProfile()
  const updated = { ...current, ...updates }
  saveProfile(updated)
  return updated
}

