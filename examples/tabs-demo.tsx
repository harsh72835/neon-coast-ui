import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="map" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="map">Map</TabsTrigger>
        <TabsTrigger value="brief">Brief</TabsTrigger>
        <TabsTrigger value="stats">Stats</TabsTrigger>
        <TabsTrigger value="online" disabled>Online</TabsTrigger>
      </TabsList>
      <TabsContent value="map" className="text-sm text-muted-foreground">Marina district. Two waypoints set.</TabsContent>
      <TabsContent value="brief" className="text-sm text-muted-foreground">Meet the contact before sunset. Bring the case.</TabsContent>
      <TabsContent value="stats" className="font-mono text-sm font-bold">Jobs done: 14 · Distance: 212 km</TabsContent>
    </Tabs>
  )
}
