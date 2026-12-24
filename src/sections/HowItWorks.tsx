import { SectionLabel, SectionHeading, FadeUp } from './Shared'
import stepsImage from '@/assets/steps-image.jpg'

const steps = [
  { n: '1', title: 'Create your account', text: 'Sign up to get started with Anosim.' },
  {
    n: '2',
    title: 'Choose your service',
    text: 'Explore Activation, Rent Number, Rent Service, Rent Mobile VoIP or eSIM.',
  },
  {
    n: '3',
    title: 'Select your options',
    text: 'Review available options, pricing, features and duration before ordering.',
  },
  {
    n: '4',
    title: 'Get connected',
    text: 'Use your service through the website, or integrate supported features into your software with our API.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto flex w-full max-w-[1080px] flex-col gap-12 px-4">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex flex-col items-center gap-2">
        <SectionLabel>HOW IT WORKS</SectionLabel>
        <SectionHeading
          title="Choose and get started"
          description="Choose your service, explore the options and follow a few simple steps to get started with Anosim."
        />
      </FadeUp>

      <FadeUp delay={150} className="flex flex-col gap-14 lg:flex-row">
        <img
          src={stepsImage}
          alt="Шаги подключения Anosim"
          className="aspect-[470/489] w-full max-w-[470px] self-center rounded-3xl object-cover lg:self-auto"
        />
        <ol className="flex flex-1 flex-col justify-center gap-6">
          {steps.map((step, i) => (
            <li key={step.n} className="flex flex-col gap-6">
              <div className="flex gap-12">
                <span className="w-5 shrink-0 text-[32px] font-semibold leading-10 text-text-secondary">
                  {step.n}
                </span>
                <div className="flex flex-col gap-2">
                  <span className="text-xl font-semibold leading-7 text-text-main">{step.title}</span>
                  <span className="text-base leading-6 text-text-main">{step.text}</span>
                </div>
              </div>
              {i < steps.length - 1 && <span className="h-px w-full bg-card-border" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </FadeUp>
    </section>
  )
}
