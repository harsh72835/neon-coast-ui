import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export default function ResizableDemo() {
  return (
    <ResizablePanelGroup direction="horizontal" className="h-64 w-full max-w-xl rounded-lg border-2 border-input">
      <ResizablePanel defaultSize={30} minSize={20}>
        <div className="p-4 font-mono text-sm">Files</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={65}><div className="p-4 font-mono text-sm">Editor</div></ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel><div className="p-4 font-mono text-sm text-muted-foreground">Terminal</div></ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
