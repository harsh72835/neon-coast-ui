import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { HeatMeter } from "@/components/ui/heat-meter"
import { Progress } from "@/components/ui/progress"

export default function CardDemo() {
  return (
    <div className="grid w-full gap-6 md:grid-cols-2">
      <Card variant="sunset">
        <CardHeader>
          <CardTitle>Marina pickup</CardTitle>
          <CardDescription>Meet the contact before sunset.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <HeatMeter level={2} />
          <Progress value={72} tone="health" segmented aria-label="Health" />
        </CardContent>
        <CardFooter>
          <Button variant="sunset">Start job</Button>
          <Button variant="neon">Map</Button>
        </CardFooter>
      </Card>
      <Card variant="neon">
        <CardHeader>
          <CardTitle>Garage</CardTitle>
          <CardDescription>Selected ride.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-mono text-sm font-bold text-accent">$ 1,204,880</p>
        </CardContent>
        <CardFooter>
          <Button>Save</Button>
          <Button variant="ghost">Cancel</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
