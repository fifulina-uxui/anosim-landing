import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { FadeUp } from '../Shared'
import { PageLabel, PageHeading } from './common'
import { faqs } from './data'

/* «Receive SMS Online FAQ» — Figma 4134:2472:
 * слева колонка 280px, справа список 720px (зазор 80px), все открыты по умолчанию. */
export default function FaqSms() {
  return (
    <section
      id="faq"
      className="mx-auto flex w-full max-w-[1080px] flex-col gap-12 px-6 lg:flex-row lg:items-start lg:gap-20 lg:px-0"
    >
      <FadeUp className="flex w-full flex-col gap-2 lg:w-[280px] lg:shrink-0">
        <PageLabel>FAQ</PageLabel>
        <PageHeading
          title="Frequently Asked Questions"
          description="Free online SMS, delivery and privacy."
          center={false}
        />
      </FadeUp>

      <FadeUp delay={100} className="w-full flex-1">
        <Accordion
          type="multiple"
          defaultValue={faqs.map((_, i) => `faq-sms-${i}`)}
          className="w-full space-y-4"
        >
          {faqs.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-sms-${i}`}
              className="border-card-border"
            >
              <AccordionTrigger className="py-0 text-left text-base font-medium leading-7 text-text-main hover:no-underline lg:text-xl [&>svg]:text-text-main">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-4 text-base leading-6 text-text-main">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeUp>
    </section>
  )
}
