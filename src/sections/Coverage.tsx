import { useCallback, useEffect, useRef, useState } from 'react'
import { SectionLabel, SectionHeading, FadeUp } from './Shared'
import flagUs from '@/assets/flag-us.svg'
import svcWhatsapp from '@/assets/svc-whatsapp.svg'
import svcTelegram from '@/assets/svc-telegram.svg'
import svcInstagram from '@/assets/svc-instagram.svg'
import svcFacebook from '@/assets/svc-facebook.svg'
import svcMessenger from '@/assets/svc-messenger.svg'
import svcX from '@/assets/svc-x.svg'
import svcTiktok from '@/assets/svc-tiktok.svg'
import svcSnapchat from '@/assets/svc-snapchat.svg'
import svcDiscord from '@/assets/svc-discord.svg'
import svcTinder from '@/assets/svc-tinder.svg'
import svcWechat from '@/assets/svc-wechat.svg'
import svcViber from '@/assets/svc-viber.svg'
import svcLine from '@/assets/svc-line.svg'
import svcSignal from '@/assets/svc-signal.svg'
import svcVk from '@/assets/svc-vk.svg'
import svcTwitch from '@/assets/svc-twitch.svg'
import svcApple from '@/assets/svc-apple.svg'
import svcGoogle from '@/assets/svc-google.svg'
import svcPaypal from '@/assets/svc-paypal.svg'
import svcSkype from '@/assets/svc-skype.svg'
import svcZoom from '@/assets/svc-zoom.svg'
import svcImo from '@/assets/svc-imo.svg'
import svcBaidu from '@/assets/svc-baidu.svg'
import svcWeibo from '@/assets/svc-weibo.svg'

/* Флаги стран — те же, что в таблице Receive SMS Online */
const flagUrls = import.meta.glob('../assets/flags/*.svg', {
  eager: true,
  import: 'default',
}) as Record<string, string>
const flagFor = (iso: string) => flagUrls[`../assets/flags/${iso.toLowerCase()}.svg`] ?? flagUs

/* Реальные сервисы с anosim.net/services (иконки — из Anosim Design System) */
const services = [
  { icon: svcWhatsapp, label: 'WhatsApp' },
  { icon: svcTelegram, label: 'Telegram' },
  { icon: svcInstagram, label: 'Instagram' },
  { icon: svcFacebook, label: 'Facebook' },
  { icon: svcTiktok, label: 'TikTok' },
  { icon: svcX, label: 'X' },
  { icon: svcDiscord, label: 'Discord' },
  { icon: svcSnapchat, label: 'Snapchat' },
  { icon: svcGoogle, label: 'Google' },
  { icon: svcApple, label: 'Apple' },
  { icon: svcMessenger, label: 'Messenger' },
  { icon: svcTinder, label: 'Tinder' },
  { icon: svcWechat, label: 'WeChat' },
  { icon: svcViber, label: 'Viber' },
  { icon: svcLine, label: 'Line' },
  { icon: svcSignal, label: 'Signal' },
  { icon: svcVk, label: 'VK' },
  { icon: svcTwitch, label: 'Twitch' },
  { icon: svcPaypal, label: 'PayPal' },
  { icon: svcSkype, label: 'Skype' },
  { icon: svcZoom, label: 'Zoom' },
  { icon: svcImo, label: 'Imo' },
  { icon: svcBaidu, label: 'Baidu' },
  { icon: svcWeibo, label: 'Sina Weibo' },
]

/* Реальные страны Free SMS с anosim.net/online-sms */
const countries = [
  { iso: 'US', label: 'United States' },
  { iso: 'NL', label: 'Netherlands' },
  { iso: 'ES', label: 'Spain' },
  { iso: 'GI', label: 'Gibraltar' },
  { iso: 'PT', label: 'Portugal' },
  { iso: 'IE', label: 'Ireland' },
  { iso: 'FI', label: 'Finland' },
  { iso: 'LV', label: 'Latvia' },
  { iso: 'UA', label: 'Ukraine' },
  { iso: 'IT', label: 'Italy' },
  { iso: 'RO', label: 'Romania' },
  { iso: 'CH', label: 'Switzerland' },
  { iso: 'CZ', label: 'Czech Republic' },
  { iso: 'AT', label: 'Austria' },
  { iso: 'GB', label: 'United Kingdom' },
  { iso: 'SE', label: 'Sweden' },
  { iso: 'DE', label: 'Germany' },
  { iso: 'PY', label: 'Paraguay' },
  { iso: 'HK', label: 'Hong Kong' },
  { iso: 'IL', label: 'Israel' },
  { iso: 'BE', label: 'Belgium' },
  { iso: 'MT', label: 'Malta' },
  { iso: 'LT', label: 'Lithuania' },
  { iso: 'SI', label: 'Slovenia' },
  { iso: 'MX', label: 'Mexico' },
  { iso: 'AU', label: 'Australia' },
  { iso: 'GE', label: 'Georgia' },
].map((c) => ({ ...c, icon: flagFor(c.iso) }))

/* Скролл-индикатор как в макете: трек 4px, #CCD2D7, pill */
function useScrollThumb() {
  const ref = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState({ height: 93, top: 0 })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const { scrollHeight, clientHeight, scrollTop } = el
    if (scrollHeight <= clientHeight) {
      setThumb({ height: 93, top: 0 })
      return
    }
    const height = Math.max(40, (clientHeight / scrollHeight) * clientHeight)
    const top = (scrollTop / (scrollHeight - clientHeight)) * (clientHeight - height)
    setThumb({ height, top })
  }, [])

  return { ref, thumb, update }
}

export default function Coverage() {
  const [tab, setTab] = useState<'services' | 'countries'>('services')
  const chips = tab === 'services' ? services : countries
  const { ref, thumb, update } = useScrollThumb()

  useEffect(() => {
    const el = ref.current
    if (el) el.scrollTop = 0
    update()
  }, [ref, update, tab])

  return (
    <section id="coverage" className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-12 px-4">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex flex-col items-center gap-2">
        <SectionLabel>GLOBAL COVERAGE</SectionLabel>
        <SectionHeading title="Services & Countries" />
      </FadeUp>

      {/* Таблица появляется чуть позже заголовка: подъём снизу + прозрачность */}
      <FadeUp delay={150} className="flex w-full flex-col items-center gap-6">
        <div className="flex w-full flex-col items-center gap-6">
        <div
          role="tablist"
          aria-label="Сервисы и страны"
          className="flex w-full max-w-[400px] items-center rounded-full bg-card-bg p-1"
        >
          {(
            [
              { id: 'services', label: 'Services' },
              { id: 'countries', label: 'Countries' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`flex h-8 flex-1 items-center justify-center rounded-full px-3 text-sm font-medium leading-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 ${
                tab === t.id ? 'bg-button-enable-bg text-white' : 'text-text-secondary hover:text-text-main'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Сетка чипов: 6 рядов в видимой области (416px), дальше — скролл, как в макете */}
        <div className="relative w-full">
          <div
            ref={ref}
            onScroll={update}
            role="tabpanel"
            className="scrollbar-none grid max-h-[416px] w-full grid-cols-2 gap-x-5 gap-y-4 overflow-y-auto md:grid-cols-4"
          >
            {chips.map((chip) => (
              <div
                key={chip.label}
                className="flex h-14 items-center gap-2 rounded-lg bg-card-bg px-4 text-base leading-6 text-text-main transition-colors hover:bg-[#C7DDEE]"
              >
                <img src={chip.icon} alt="" className="h-6 w-6 shrink-0" aria-hidden="true" />
                {chip.label}
              </div>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 top-0 w-1 rounded-full bg-card-border"
            style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
          />
        </div>
        </div>

        <div className="w-full md:w-auto">
        <a
          href={tab === 'services' ? 'https://anosim.net/services' : 'https://anosim.net/online-sms'}
          className="flex h-10 w-full items-center justify-center rounded-full bg-button-enable-bg px-4 text-sm font-medium leading-5 text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:h-12 md:w-auto md:px-8 md:text-base md:leading-6"
        >
          {tab === 'services' ? 'See all services' : 'See all countries'}
        </a>
        </div>
      </FadeUp>
    </section>
  )
}
