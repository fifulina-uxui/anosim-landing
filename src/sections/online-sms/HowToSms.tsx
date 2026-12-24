import { FadeUp } from '../Shared'
import { PageLabel, PageHeading } from './common'
import { steps } from './data'
import stepsPhoto from '@/assets/online-sms/steps-photo.jpg'

/* «How to Receive SMS Online» — Figma 4134:2300:
 * слева колонка 470px с фото, справа 5 пронумерованных шагов с разделителями. */
export default function HowToSms() {
  return (
    <section className="mx-auto flex w-full max-w-[1080px] flex-col gap-8 px-6 lg:flex-row lg:items-stretch lg:gap-20 lg:px-0">
      <FadeUp className="flex w-full flex-col gap-6 lg:w-[470px] lg:shrink-0 lg:gap-8">
        <div className="flex flex-col items-start gap-2">
          <PageLabel>HOW IT WORKS</PageLabel>
          <PageHeading
            title="How to Receive SMS Online"
            description="Get started in five steps, right in your browser."
            center={false}
          />
        </div>
        <img
          src={stepsPhoto}
          alt="Получение SMS-кода онлайн"
          className="h-[292px] w-full rounded-3xl object-cover lg:h-[401px]"
        />
      </FadeUp>

      <FadeUp delay={100} className="flex w-full flex-1 flex-col gap-6">
        {steps.map((s) => (
          <div
            key={s.num}
            className="flex flex-col gap-4 border-b border-card-border pb-6 lg:gap-6"
          >
            <div className="flex items-start gap-4 lg:gap-12">
              <span className="w-5 shrink-0 text-2xl font-semibold leading-8 text-text-secondary lg:text-[32px] lg:leading-10">
                {s.num}
              </span>
              <div className="flex flex-1 flex-col gap-2">
                <h3 className="text-base font-semibold leading-7 text-text-main lg:text-xl">
                  {s.title}
                </h3>
                <p className="text-base leading-6 text-text-main">{s.text}</p>
              </div>
            </div>
          </div>
        ))}
      </FadeUp>
    </section>
  )
}
