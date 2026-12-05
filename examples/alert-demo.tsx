import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
)

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Alert variant="info">
        <Icon d="M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>You can add components with the shadcn CLI.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <Icon d="M5 12.5l4.5 4.5L19 7.5" />
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>Your site is live.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <Icon d="M12 4l9 16H3z M12 10v4 M12 17h.01" />
        <AlertTitle>Trial ends in 3 days</AlertTitle>
        <AlertDescription>Pick a plan to keep your projects.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <Icon d="M6 6l12 12 M18 6L6 18" />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Check your card details and try again.</AlertDescription>
      </Alert>
    </div>
  )
}
