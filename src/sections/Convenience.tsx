import { SectionLabel, SectionHeading, FadeUp } from './Shared'
import icBrowsers from '@/assets/ic-browsers.svg'
import icSealcheck from '@/assets/ic-sealcheck.svg'
import icGlobe from '@/assets/ic-globe.svg'

const features = [
  {
    icon: icBrowsers,
    title: 'Your services in one place',
    text: 'Explore activations, number rentals, Mobile VoIP and eSIM plans without searching across separate providers.',
  },
  {
    icon: icSealcheck,
    title: 'A choice that fits your task',
    text: 'Start with what you need: one verification code, repeated SMS, a flexible number rental or mobile data for travel.',
  },
  {
    icon: icGlobe,
    title: 'The details that matter',
    text: 'Receive SMS codes using numbers worldwide. Explore available locations for your service.',
  },
]

export default function Convenience() {
  return (
    <section id="convenience" className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-12 px-4">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex flex-col items-center gap-2">
        <SectionLabel>CONVENIENCE</SectionLabel>
        <SectionHeading title="More options. Less searching" />
      </FadeUp>

      <div className="grid w-full gap-14 md:grid-cols-3">
        {features.map((f, i) => (
          /* Карточки появляются последовательно: подъём снизу + прозрачность */
          <FadeUp key={f.title} delay={i * 150}>
            <div className="flex flex-col gap-4">
              <img src={f.icon} alt="" className="h-10 w-10" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <h3 className="text-[32px] font-semibold leading-10 text-text-main">{f.title}</h3>
                <p className="text-base leading-6 text-text-main">{f.text}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
