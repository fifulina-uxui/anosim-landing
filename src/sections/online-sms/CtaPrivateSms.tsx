import { FadeUp } from '../Shared'
import { dsButtonClass } from '@/components/ui/ds-button'
import { PageHeading } from './common'

/* «Need a Private SMS Number?» — Figma 4134:2528 */
export default function CtaPrivateSms() {
  return (
    <section className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-6 lg:px-20">
      <FadeUp className="flex flex-col items-center gap-6 text-center">
        <PageHeading
          title="Need a Private SMS Number?"
          description="Compare SMS activation and private number rentals. Choose your country, service and rental period."
        />
        <a href="https://anosim.net/rentnumber" className={dsButtonClass('lg', 'w-full justify-center lg:w-auto')}>
          View Private Numbers
        </a>
      </FadeUp>
    </section>
  )
}
