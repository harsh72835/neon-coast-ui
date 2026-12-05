import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Spinner className="size-4" />
      <Spinner />
      <Spinner className="size-8" />
      <Button disabled>
        <Spinner className="size-4" label="Saving" />
        Saving
      </Button>
    </div>
  )
}
