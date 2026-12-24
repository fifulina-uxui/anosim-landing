import { Mail, Send } from 'lucide-react'
import logo from '@/assets/logo.svg'

const columns = [
  {
    heading: 'PRODUCTS',
    links: [
      { label: 'Activation', href: 'https://anosim.net/activation' },
      { label: 'Rent Number', href: 'https://anosim.net/rent-number' },
      { label: 'Rent Service', href: 'https://anosim.net/rent-service' },
      { label: 'Rent Mobile VoIP', href: 'https://anosim.net/rent-mobile-voip' },
      { label: 'eSIM', href: 'https://anosim.net/esim' },
    ],
  },
  {
    heading: 'RESOURCES',
    links: [
      { label: 'API Documentation', href: 'https://anosim.net/api' },
      { label: 'Blog', href: '#blog' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact Support', href: 'mailto:support@anosim.net' },
    ],
  },
  {
    heading: 'PARTNER',
    links: [
      { label: 'Affiliate program', href: 'https://anosim.net/affiliate' },
      { label: 'Become reseller', href: 'https://anosim.net/reseller' },
      { label: 'Our Partners', href: 'https://anosim.net/partners' },
    ],
  },
  {
    heading: 'COMPANY & POLICIES',
    links: [
      { label: 'About Us', href: 'https://anosim.net/about' },
      { label: 'Terms and Conditions', href: 'https://anosim.net/terms' },
      { label: 'Privacy Policy', href: 'https://anosim.net/privacy' },
      { label: 'Payment Policy', href: 'https://anosim.net/payment-policy' },
      { label: 'Delivery Policy', href: 'https://anosim.net/delivery-policy' },
      { label: 'Refund Policy', href: 'https://anosim.net/refund-policy' },
    ],
  },
]

const linkClass =
  'rounded text-sm leading-5 text-white transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="w-full rounded-t-3xl bg-button-enable-bg pb-10 pt-14 text-white">
        <div className="mx-auto flex w-full max-w-[1112px] flex-col gap-6 px-4 sm:px-0">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-28">
          <div className="flex flex-col gap-12">
            <a href="#top" aria-label="Anosim — на главную">
              <img src={logo} alt="Anosim" className="h-[30px] w-[166px] brightness-0 invert" />
            </a>
            <div className="flex gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold leading-5">CONTACT US</span>
                <div className="flex gap-3">
                  <a href="mailto:support@anosim.net" aria-label="Написать на почту" className={linkClass}>
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href="https://t.me/anosim" aria-label="Telegram Anosim" className={linkClass}>
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <span className="w-px self-stretch bg-white" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold leading-5">FOLLOW US</span>
                <div className="flex gap-3">
                  <a href="https://t.me/anosim" aria-label="Telegram-канал Anosim" className={linkClass}>
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <nav
            className="grid flex-1 grid-cols-2 gap-8 lg:flex lg:flex-row lg:justify-between lg:gap-24"
            aria-label="Навигация в футере"
          >
            {columns.map((col) => (
              <div key={col.heading} className="flex flex-col gap-4">
                <span className="text-sm font-semibold leading-5">{col.heading}</span>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <span className="h-px w-full bg-white" aria-hidden="true" />
        <p className="text-center text-sm leading-5">© 2024 - 2026. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
