import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

const nav = [
  { label: "Dashboard", active: true },
  { label: "Deployments", badge: "3" },
  { label: "Components" },
  { label: "Settings" },
]

export default function SidebarDemo() {
  return (
    <div className="relative h-96 w-full overflow-hidden rounded-lg border-2 border-input [transform:translateZ(0)]">
      <SidebarProvider className="min-h-0 h-full">
        <Sidebar collapsible="icon">
          <SidebarHeader><span className="font-display text-xl text-sunset">Neon Coast</span></SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarMenu>
                {nav.map((n) => (
                  <SidebarMenuItem key={n.label}>
                    <SidebarMenuButton isActive={n.active} tooltip={n.label}>{n.label}</SidebarMenuButton>
                    {n.badge && <SidebarMenuBadge>{n.badge}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter><span className="font-mono text-xs text-muted-foreground">v1.0 · night</span></SidebarFooter>
        </Sidebar>
        <SidebarInset className="p-4">
          <SidebarTrigger />
          <p className="mt-4 text-sm text-muted-foreground">Press ⌘B to collapse the sidebar.</p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
