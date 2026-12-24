import { ChevronDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import logo from '@/assets/logo.svg'
import flagUs from '@/assets/flag-us.svg'
import icProdActivation from '@/assets/ic-prod-activation.svg?raw'
import icProdEsim from '@/assets/ic-prod-esim.svg?raw'
import icProdRentNumber from '@/assets/ic-prod-rent-number.svg?raw'
import icProdOnlineSms from '@/assets/ic-prod-online-sms.svg?raw'
import icProdRentService from '@/assets/ic-prod-rent-service.svg?raw'
import icProdTempNumber from '@/assets/ic-prod-temp-number.svg?raw'
import icProdMobileVoip from '@/assets/ic-prod-mobile-voip.svg?raw'

type Product = {
  icon: string
  title: string
  desc: string
  href: string
}

/* Структура колонок — как в Figma: «Products dropdown · Full width» */
const productColumns: Product[][] = [
  [
    {
      icon: icProdActivation.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'Activation',
      desc: 'Get a one-time SMS verification code.',
      href: 'https://anosim.net/activation',
    },
    {
      icon: icProdEsim.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'eSIM',
      desc: 'Mobile data without a physical SIM.',
      href: 'https://anosim.net/esim',
    },
  ],
  [
    {
      icon: icProdRentNumber.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'Rent Number',
      desc: 'Receive SMS from multiple services.',
      href: 'https://anosim.net/rentnumber',
    },
    {
      icon: icProdOnlineSms.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'Online SMS',
      desc: 'Receive SMS on free public numbers.',
      href: 'https://anosim.net/online-sms',
    },
  ],
  [
    {
      icon: icProdRentService.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'Rent Service',
      desc: 'Receive multiple SMS for one service.',
      href: 'https://anosim.net/rentservice',
    },
    {
      icon: icProdTempNumber.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'Temp Number',
      desc: 'Explore temporary phone numbers.',
      href: 'https://anosim.net/temp-number',
    },
  ],
  [
    {
      icon: icProdMobileVoip.replace(/fill=\"#0D1318\"/g, 'fill=\"currentColor\"'),
      title: 'Rent Mobile VoIP',
      desc: 'Rent a number for incoming SMS and calls.',
      href: 'https://anosim.net/rentvos',
    },
  ],
]

const menu = [
  { label: 'Mobile Proxies', href: 'https://anosim.net/mobile-proxies' },
  { label: 'Blog', href: '#blog' },
]

const languages = ['EN', 'RU', 'DE'] as const

import { useEffect, useRef, useState } from 'react'

export default function Header() {
  const [lang, setLang] = useState<(typeof languages)[number]>('EN')
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const productsPinned = useRef(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (y > lastScrollY.current && y > 120) {
        /* скролл вниз — прячем хедер (как у Klarna) */
        setHidden(true)
        productsPinned.current = false
        setProductsOpen(false)
      } else if (y < lastScrollY.current) {
        /* скролл вверх — возвращаем */
        setHidden(false)
      }
      lastScrollY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!productsOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        productsPinned.current = false
        setProductsOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [productsOpen])

  const openProductsByHover = () => {
    productsPinned.current = false
    setProductsOpen(true)
  }
  const closeProductsByHover = () => {
    if (!productsPinned.current) setProductsOpen(false)
  }
  const toggleProductsByClick = () => {
    if (productsOpen && productsPinned.current) {
      productsPinned.current = false
      setProductsOpen(false)
    } else {
      productsPinned.current = true
      setProductsOpen(true)
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 flex h-[88px] w-full items-center justify-between border-b bg-global-bg px-4 transition-[border-color,transform] duration-300 md:px-20 ${
        scrolled ? 'border-[#CCD2D7]' : 'border-transparent'
      } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      onMouseLeave={closeProductsByHover}
    >
      <a href="#top" aria-label="Anosim — на главную">
        <img src={logo} alt="Anosim" className="h-[30px] w-[166px]" />
      </a>

      <div className="flex items-center gap-6 md:gap-20">
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
          <button
            type="button"
            aria-expanded={productsOpen}
            aria-controls="products-dropdown"
            onMouseEnter={openProductsByHover}
            onFocus={() => setProductsOpen(true)}
            onClick={toggleProductsByClick}
            className={`flex items-center gap-1 border-b py-1 text-sm font-medium leading-5 text-text-main transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${
              productsOpen
                ? 'border-brand-500'
                : 'border-transparent hover:border-brand-500'
            }`}
          >
            Products
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          {menu.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setProductsOpen(false)}
              className="flex items-center gap-1 border-b border-transparent py-1 text-sm font-medium leading-5 text-text-main transition-colors hover:border-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger className="group flex h-10 items-center gap-1 rounded-full border border-brand-600 px-4 text-sm font-medium leading-5 text-brand-600 transition-colors hover:bg-button-enable-bg-500/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500">
              <img src={flagUs} alt="" className="h-4 w-4" aria-hidden="true" />
              {lang}
              <ChevronDown
                className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((l) => (
                <DropdownMenuItem key={l} onSelect={() => setLang(l)} className="cursor-pointer">
                  {l}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <a
            href="https://anosim.net/register"
            className="flex h-10 items-center rounded-full bg-button-enable-bg px-4 text-sm font-medium leading-5 text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            Register
          </a>
          <a
            href="https://anosim.net/login"
            className="hidden h-10 items-center rounded-full bg-button-enable-bg px-4 text-sm font-medium leading-5 text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:flex"
          >
            Login
          </a>
        </div>
      </div>

      {/* Products dropdown · Full width — по компоненту из Figma */}
      {productsOpen && (
        <div
          id="products-dropdown"
          className="products-dropdown absolute inset-x-0 top-full hidden bg-global-bg px-4 py-6 shadow-[0_8px_12px_-8px_rgba(10,20,28,0.06)] md:px-20 lg:block"
        >
          <div className="grid grid-cols-4 gap-6">
            {productColumns.map((column, i) => (
              <div key={i} className="flex flex-col gap-4">
                {column.map((product) => (
                  <a
                    key={product.title}
                    href={product.href}
                    className="group flex h-24 items-start gap-3 rounded-[8px] p-3 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                  >
                    <span
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 text-text-main transition-colors duration-200 group-hover:text-brand-600 [&_svg]:h-6 [&_svg]:w-6"
                      dangerouslySetInnerHTML={{ __html: product.icon }}
                    />
                    <span className="flex flex-col gap-1">
                      <span className="text-sm font-medium leading-5 text-text-main transition-colors group-hover:text-brand-600">
                        {product.title}
                      </span>
                      <span className="text-sm font-normal leading-5 text-text-main">
                        {product.desc}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
