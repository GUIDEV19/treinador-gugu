"use client"

import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { clientesNav } from "@/features/clientes"
import { configuracoesNav } from "@/features/configuracoes"

import { NavMain } from "./nav-main"
import { SidebarFooterNav, SidebarProfile } from "./sidebar-profile"
import type { NavGroup } from "../types"

const groups = [
  { label: "Principal", items: [clientesNav] },
  { label: "Sistema", items: [configuracoesNav] },
] satisfies NavGroup[]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="floating" collapsible="icon" {...props}>
      <SidebarHeader className="relative">
        <SidebarProfile />
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <NavMain groups={groups} />
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <SidebarFooterNav />
      </SidebarFooter>
    </Sidebar>
  )
}
