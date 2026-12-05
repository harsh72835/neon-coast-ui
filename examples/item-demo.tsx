import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle } from "@/components/ui/item"

export default function ItemDemo() {
  return (
    <ItemGroup className="w-full max-w-md">
      <Item variant="neon">
        <ItemMedia variant="icon">▲</ItemMedia>
        <ItemContent>
          <ItemTitle>Production deploy</ItemTitle>
          <ItemDescription>main · 2 min ago</ItemDescription>
        </ItemContent>
        <ItemActions><Badge>Live</Badge></ItemActions>
      </Item>
      <ItemSeparator />
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Preview · feat/sidebar</ItemTitle>
          <ItemDescription>Built in 41s</ItemDescription>
        </ItemContent>
        <ItemActions><Button size="sm" variant="outline">View</Button></ItemActions>
      </Item>
    </ItemGroup>
  )
}
