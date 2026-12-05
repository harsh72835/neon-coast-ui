import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioDemo() {
  return (
    <div className="w-[420px] max-w-full">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg border-2 border-input bg-muted">
        <div role="img" aria-label="16 by 9 placeholder" className="relative size-full">
          <div className="absolute inset-x-[25%] top-[18%] aspect-[2/1] rounded-t-full bg-sunset" />
          <div className="absolute inset-x-0 top-[62%] h-1 bg-secondary" />
          <span className="absolute bottom-3 right-3 font-mono text-xs font-bold text-muted-foreground">16 : 9</span>
        </div>
      </AspectRatio>
    </div>
  )
}
