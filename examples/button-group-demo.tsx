import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline">Prev</Button>
        <ButtonGroupText>Page 2 / 9</ButtonGroupText>
        <Button variant="outline">Next</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="sunset">Deploy</Button>
        <ButtonGroupSeparator />
        <Button variant="sunset" size="icon" aria-label="More deploy options">▾</Button>
      </ButtonGroup>
    </div>
  )
}
