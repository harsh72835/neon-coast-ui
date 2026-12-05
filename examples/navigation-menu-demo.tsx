import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const components = [
  ["Button", "Sunset, neon and outline variants."],
  ["Command", "A ⌘K search palette."],
  ["Data Table", "Sort, filter and page rows."],
  ["Minimap Frame", "A HUD map with a compass."],
]

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1">
              <li><NavigationMenuLink href="/docs"><span className="font-display text-lg uppercase tracking-[0.05em] text-foreground">Introduction</span><span className="text-muted-foreground">What Neon Coast is.</span></NavigationMenuLink></li>
              <li><NavigationMenuLink href="/docs/installation"><span className="font-display text-lg uppercase tracking-[0.05em] text-foreground">Installation</span><span className="text-muted-foreground">Add it to your app.</span></NavigationMenuLink></li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[520px] grid-cols-2 gap-1">
              {components.map(([title, desc]) => (
                <li key={title}>
                  <NavigationMenuLink href="#">
                    <span className="font-display text-lg uppercase tracking-[0.05em] text-foreground">{title}</span>
                    <span className="text-muted-foreground">{desc}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
