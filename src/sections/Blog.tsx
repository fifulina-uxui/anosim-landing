import { ArrowRight } from 'lucide-react'
import { SectionLabel, SectionHeading, FadeUp } from './Shared'
import blogFeatured from '@/assets/blog-featured.jpg'

const posts = [
  {
    tags: ['bank verification codes overseas', 'bank sms abroad', 'bank sms abroad'],
    title: 'Using Proxies with Puppeteer for Scraping: A Practical Guide',
    excerpt:
      'A proxy can be configured correctly and still leave a Puppeteer scraping workflow unreliable',
    href: 'https://anosim.net/blog',
  },
  {
    tags: ['bank verification codes overseas', 'bank sms abroad', 'bank sms abroad'],
    title: 'Using Proxies with Puppeteer for Scraping: A Practical Guide',
    excerpt:
      'A proxy can be configured correctly and still leave a Puppeteer scraping workflow unreliable',
    href: 'https://anosim.net/blog',
  },
  {
    tags: ['bank verification codes overseas', 'bank sms abroad', 'bank sms abroad'],
    title: 'Using Proxies with Puppeteer for Scraping: A Practical Guide',
    excerpt:
      'A proxy can be configured correctly and still leave a Puppeteer scraping workflow unreliable',
    href: 'https://anosim.net/blog',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-12 px-4">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex flex-col items-center gap-2">
        <SectionLabel>BLOG</SectionLabel>
        <SectionHeading
          title="Getting started guides"
          description="Explore product guides, practical tips and the latest Anosim updates."
        />
      </FadeUp>

      <div className="flex w-full flex-col gap-10">
        <div className="w-full">
        <ul className="flex w-full flex-col gap-4">
          {posts.map((post, i) => (
            <li key={i} className="flex flex-col gap-4">
              {/* Карточки появляются одна за другой: подъём снизу + прозрачность */}
              <FadeUp delay={i * 150} className="flex flex-col gap-4">
              <a
                href={post.href}
                className="group flex flex-col gap-6 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:flex-row md:items-center"
              >
                <img
                  src={blogFeatured}
                  alt=""
                  className="h-[156px] w-full rounded-lg object-cover md:w-[280px] md:shrink-0"
                />
                <div className="flex flex-col justify-center gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="inline-flex h-5 items-center rounded bg-purple-100 px-1.5 text-xs font-medium leading-4 text-purple-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xl font-semibold leading-7 text-text-main transition-colors group-hover:text-brand-500">
                      {post.title}
                    </span>
                    <span className="text-base leading-6 text-text-main">{post.excerpt}</span>
                  </div>
                </div>
                <ArrowRight
                  className="hidden h-6 w-6 shrink-0 text-text-secondary transition-transform group-hover:translate-x-1 md:block"
                  aria-hidden="true"
                />
              </a>
              {i < posts.length - 1 && <span className="h-px w-full bg-card-border" aria-hidden="true" />}
              </FadeUp>
            </li>
          ))}
        </ul>
        </div>

        <div className="flex w-full justify-center md:w-auto">
          <a
            href="https://anosim.net/blog"
            className="flex h-12 w-full items-center justify-center rounded-full bg-button-enable-bg px-4 text-sm font-medium leading-5 text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:w-auto md:px-8 md:text-base md:leading-6"
          >
            Visit the blog
          </a>
        </div>
      </div>
    </section>
  )
}
