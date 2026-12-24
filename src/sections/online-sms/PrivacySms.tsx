import { FadeUp } from '../Shared'
import { PageLabel, PageHeading } from './common'
import sim1 from '@/assets/online-sms/sim-card-1.jpg'
import sim2 from '@/assets/online-sms/sim-card-2.jpg'

const cards = [
  {
    title: 'Real SIM Numbers',
    desc: 'Real SIM numbers on local mobile networks. SMS delivery and platform acceptance may vary.',
    img: sim1,
  },
  {
    title: 'Public SMS Inboxes',
    desc: 'All SMS codes are public. Never use for banking, private accounts or password resets.',
    img: sim2,
  },
]

/* «Real SIM Numbers. Public SMS.» — Figma 4134:2420:
 * две фото-карточки 528×600, текст слева сверху поверх светлой части фото. */
export default function PrivacySms() {
  return (
    <section className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-8 px-6 lg:gap-12 lg:px-0">
      <FadeUp className="flex flex-col items-center gap-2">
        <PageLabel>BEFORE YOU START</PageLabel>
        <PageHeading
          title="Real SIM Numbers. Public SMS."
          description="Receive SMS online with real SIM numbers and free public inboxes."
        />
      </FadeUp>

      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
        {cards.map((c, i) => (
          <FadeUp key={c.title} delay={i * 100} className="w-full">
            <article className="relative h-[440px] w-full overflow-hidden rounded-3xl p-6 lg:h-[600px] lg:p-10">
              <img
                src={c.img}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="relative z-10 flex flex-col gap-4">
                <h3 className="text-2xl font-semibold leading-8 text-text-main lg:text-[32px] lg:leading-10">
                  {c.title}
                </h3>
                <p className="text-base leading-6 text-text-main lg:text-xl lg:leading-7">
                  {c.desc}
                </p>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
