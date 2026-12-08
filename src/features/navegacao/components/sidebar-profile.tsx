"use client"

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleHelpIcon,
  LogOutIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function SidebarProfile() {
  return (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" className="pr-8" render={<div />}>
            <Avatar>
              <AvatarFallback>G</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate text-xs text-muted-foreground uppercase">
                Treinador
              </span>
              <span className="truncate font-medium">Gugu</span>
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarCollapseButton />
    </>
  )
}

export function SidebarFooterNav() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="Ajuda">
          <CircleHelpIcon />
          <span>Ajuda</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="Sair">
          <LogOutIcon />
          <span>Sair</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function SidebarCollapseButton() {
  const { state, isMobile, toggleSidebar } = useSidebar()
  const collapsed = state === "collapsed" && !isMobile
  const Icon = collapsed ? ChevronRightIcon : ChevronLeftIcon

  return (
    <Button
      variant="outline"
      size="icon-xs"
      className="absolute top-4 right-0 z-20 translate-x-1/2"
      onClick={toggleSidebar}
    >
      <Icon />
      <span className="sr-only">
        {collapsed ? "Expandir menu" : "Recolher menu"}
      </span>
    </Button>
  )
}
