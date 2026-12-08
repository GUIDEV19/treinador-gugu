import type { LucideIcon } from "lucide-react"

export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  items?: {
    title: string
    href: string
  }[]
}

export type NavGroup = {
  label: string
  items: NavItem[]
}
