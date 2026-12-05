import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="free" className="w-full max-w-xl">
      <AccordionItem value="free">
        <AccordionTrigger>Is it free?</AccordionTrigger>
        <AccordionContent>Yes. MIT licensed: copy it, change it, ship it.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="shadcn">
        <AccordionTrigger>Does it work with my shadcn app?</AccordionTrigger>
        <AccordionContent>Same component APIs. Swap the files and the theme in globals.css.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="light">
        <AccordionTrigger>Is there a light theme?</AccordionTrigger>
        <AccordionContent>Day is the light theme. Night is the default.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
