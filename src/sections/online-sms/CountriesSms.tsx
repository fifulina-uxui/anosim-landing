import { FadeUp } from '../Shared'
import { PageLabel, PageHeading } from './common'
import { countries } from './data'

/* «Free Phone Numbers by Country» — Figma 4134:2351:
 * 3 колонки (gap-x 48px, gap-y 40px), карточка p-4 r-12 #F5F5F5;
 * на hover — белый фон и синий заголовок #1F78BD (состояние Hover в компоненте). */
export default function CountriesSms({
  onSelectCountry,
}: {
  onSelectCountry?: (code: string) => void
}) {
  return (
    <section className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-8 px-6 lg:gap-12 lg:px-0">
      <FadeUp className="flex flex-col items-center gap-2">
        <PageLabel>COUNTRIES</PageLabel>
        <PageHeading
          title="Free Phone Numbers by Country"
          description="Find free phone numbers in {{free_countries}} countries and regions. Select a country to view numbers and public SMS inboxes."
        />
      </FadeUp>

      <FadeUp delay={100} className="w-full">
        <ul className="grid w-full grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
          {countries.map((c) => (
            <li key={c.name}>
              <a
                href="#online-sms"
                onClick={(e) => {
                  const code = c.name.match(/\(\+(\d+)\)/)?.[1]
                  if (code && onSelectCountry) {
                    e.preventDefault()
                    onSelectCountry(`+${code}`)
                  }
                }}
                className="group flex h-full flex-col gap-2 rounded-xl bg-[#F5F5F5] p-4 transition-colors duration-200 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
              >
                <div className="flex items-center gap-2">
                  <img src={c.flag} alt="" className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="text-2xl font-semibold leading-8 text-text-main transition-colors duration-200 group-hover:text-[#1F78BD]">
                    {c.name}
                  </h3>
                </div>
                <p className="text-base leading-6 text-text-main">{c.desc}</p>
              </a>
            </li>
          ))}
        </ul>
      </FadeUp>
    </section>
  )
}
