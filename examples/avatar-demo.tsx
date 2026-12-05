import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar ring className="size-12">
        <AvatarImage src="/avatars/you.png" alt="Your profile photo" />
        <AvatarFallback>HK</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>RS</AvatarFallback>
      </Avatar>
      <div className="flex -space-x-2">
        <Avatar className="ring-2 ring-background"><AvatarFallback>AB</AvatarFallback></Avatar>
        <Avatar className="ring-2 ring-background"><AvatarFallback>CD</AvatarFallback></Avatar>
        <Avatar className="ring-2 ring-background"><AvatarFallback className="text-primary">+5</AvatarFallback></Avatar>
      </div>
    </div>
  )
}
