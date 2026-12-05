import { Blockquote, H1, H2, InlineCode, Lead, List, NeonScript, P } from "@/components/ui/typography"

export default function TypographyDemo() {
  return (
    <article className="max-w-xl">
      <NeonScript>Neon nights</NeonScript>
      <H1>Welcome to the coast</H1>
      <Lead>Components for apps that glow after dark.</Lead>
      <H2>Getting started</H2>
      <P>Install a component with <InlineCode>npx shadcn add</InlineCode> and it lands in your project as source you own.</P>
      <List>
        <li>Night is the default theme</li>
        <li>Day keeps the same tokens</li>
      </List>
      <Blockquote>Use the sunset gradient once per view.</Blockquote>
    </article>
  )
}
