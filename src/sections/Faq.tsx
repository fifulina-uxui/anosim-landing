import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { SectionLabel, FadeUp } from './Shared'

const faqs = [
  {
    q: 'How does Anosim ensure my anonymity?',
    a: 'Anosim employs state-of-the-art encryption and security measures to protect your identity. Our services are designed to keep your personal information confidential, providing a secure online experience.',
  },
  {
    q: 'Can I use Anosim business purposes?',
    a: 'Anosim brings together SMS Activation, Rent Number, Rent Service, Rent Mobile VoIP and eSIM, so you can explore different options in one place.',
  },
  {
    q: 'What types of numbers can I rent, and how long?',
    a: 'Anosim offers a variety of numbers for rent, including local and international options. You can choose short-term or long-term rentals based on your requirements. Our user-friendly platform allows you to customize your rental period.',
  },
  {
    q: 'How does the OTP verification process work with Anosim?',
    a: "Anosim integrates OTP verification seamlessly into its services. When required, you'll receive secure OTPs without compromising your anonymity. Our system ensures a smooth and confidential verification process for your peace of mind.",
  },
  {
    q: 'Are Anosim’s services compliant with privacy regulations?',
    a: 'Yes, Anosim adheres to strict privacy standards and complies with relevant regulations. We prioritize the protection of your data and ensure that our services align with the highest privacy and security standards.',
  },
  {
    q: 'What are some important tips for successful verification/setup?',
    a: [
      'Use a clean mobile proxy / clean IP',
      'Avoid oversold residential proxy pools whenever possible',
      'Stable mobile connections usually work better than heavily shared residential pools',
      'Keep the same IP during the entire verification process',
      'Do not constantly rotate fingerprints, devices, or browser environments during setup',
      'Use a clean browser profile with no suspicious history/cookies/extensions',
      'Anti-detect browsers such as Octo Browser can help maintain a stable fingerprint/profile',
      'Avoid logging into many different accounts from the same browser profile',
      'Avoid switching between VPNs/proxies/devices during verification',
      'Fresh browser profiles generally perform much better than reused "burned" profiles',
      'For customers who need stable proxies, we can also recommend our partner Proxied, where you can get dedicated rotating proxies with unlimited traffic and self-managed IP rotation.',
    ],
    footer:
      'Many verification problems are not caused by the phone number itself, but by an unstable or flagged setup environment.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="mx-auto flex w-full max-w-[1080px] flex-col gap-12 px-4 lg:flex-row lg:items-start">
      {/* Заголовок блока: лёгкое проявление по позиции и прозрачности */}
      <FadeUp className="flex w-full flex-col gap-2 lg:w-[280px] lg:shrink-0">
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="text-5xl font-semibold leading-[56px] text-text-main">Frequently Asked Questions</h2>
        <p className="text-xl leading-7 text-text-main">Everything you need to know</p>
      </FadeUp>

      <FadeUp delay={150} className="w-full flex-1">
      <div className="w-full flex-1">
      <Accordion
        type="multiple"
        defaultValue={faqs.map((_, i) => `item-${i}`)}
        className="w-full flex-1"
      >
        {faqs.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-card-border">
            <AccordionTrigger className="text-left text-xl font-medium leading-7 text-text-main hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-base leading-6 text-text-main">
              {'footer' in item ? (
                <div className="flex flex-col gap-4">
                  <p>Some important tips for successful verification/setup:</p>
                  <ul className="flex list-disc flex-col gap-1 pl-6">
                    {(item.a as string[]).map((tip, j) => (
                      <li key={j}>{tip}</li>
                    ))}
                  </ul>
                  <p>{item.footer}</p>
                </div>
              ) : (
                <p>{item.a as string}</p>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      </div>
      </FadeUp>
    </section>
  )
}
