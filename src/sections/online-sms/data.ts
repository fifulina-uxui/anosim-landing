// Данные секций страницы Online SMS из макета Figma (4087:10319)

import flag00 from '@/assets/online-sms/flags/flag-00.svg'
import flag01 from '@/assets/online-sms/flags/flag-01.svg'
import flag02 from '@/assets/online-sms/flags/flag-02.svg'
import flag03 from '@/assets/online-sms/flags/flag-03.svg'
import flag04 from '@/assets/online-sms/flags/flag-04.svg'
import flag05 from '@/assets/online-sms/flags/flag-05.svg'
import flag06 from '@/assets/online-sms/flags/flag-06.svg'
import flag07 from '@/assets/online-sms/flags/flag-07.svg'
import flag08 from '@/assets/online-sms/flags/flag-08.svg'
import flag09 from '@/assets/online-sms/flags/flag-09.svg'
import flag10 from '@/assets/online-sms/flags/flag-10.svg'
import flag11 from '@/assets/online-sms/flags/flag-11.svg'
import flag12 from '@/assets/online-sms/flags/flag-12.svg'
import flag13 from '@/assets/online-sms/flags/flag-13.svg'
import flag14 from '@/assets/online-sms/flags/flag-14.svg'
import flag15 from '@/assets/online-sms/flags/flag-15.svg'
import flag16 from '@/assets/online-sms/flags/flag-16.svg'
import flag17 from '@/assets/online-sms/flags/flag-17.svg'

export interface CountryItem { name: string; desc: string; flag: string }
export const countries: CountryItem[] = [
  { name: "United States (+1)", desc: "Receive SMS with a free US number. Copy the full number, including +1.", flag: flag00 },
  { name: "United Kingdom (+44)", desc: "Browse free UK numbers for SMS. Use the +44 country code.", flag: flag01 },
  { name: "Germany (+49)", desc: "Receive SMS online with a free German number, including the +49 code.", flag: flag02 },
  { name: "Australia (+61)", desc: "Choose a free Australian SMS number and copy it with +61.", flag: flag03 },
  { name: "Italy (+39)", desc: "Browse free Italian numbers and incoming SMS. Include +39.", flag: flag04 },
  { name: "Spain (+34)", desc: "Use a free Spanish number to receive SMS online. Include +34.", flag: flag05 },
  { name: "Netherlands (+31)", desc: "View free Dutch numbers and public SMS inboxes. Copy the +31 code.", flag: flag06 },
  { name: "Hong Kong (+852)", desc: "Receive SMS with a free Hong Kong number. Include +852.", flag: flag07 },
  { name: "Switzerland (+41)", desc: "Browse free Swiss SMS numbers. Copy the full number with +41.", flag: flag08 },
  { name: "Finland (+358)", desc: "Choose a free Finnish number and view incoming SMS. Include +358.", flag: flag09 },
  { name: "Ukraine (+380)", desc: "Receive SMS with a free Ukrainian number, including +380.", flag: flag10 },
  { name: "Portugal (+351)", desc: "Browse free Portuguese numbers and SMS inboxes. Include +351.", flag: flag11 },
  { name: "Austria (+43)", desc: "Choose a free Austrian SMS number. Copy it with the +43 code.", flag: flag12 },
  { name: "Israel (+972)", desc: "Receive SMS online with a free Israeli number. Include +972.", flag: flag13 },
  { name: "Ireland (+353)", desc: "Browse free Irish numbers for SMS. Use the +353 country code.", flag: flag14 },
  { name: "Czech Republic (+420)", desc: "View free Czech numbers and incoming SMS. Include +420.", flag: flag15 },
  { name: "Lithuania (+370)", desc: "Choose a free Lithuanian SMS number and copy it with +370.", flag: flag16 },
  { name: "Slovenia (+386)", desc: "Receive SMS with a free Slovenian number. Include the +386 code.", flag: flag17 },
]

export const steps = [
  {
    "num": "1",
    "title": "Choose a country",
    "text": "Choose a country supported by the website or app."
  },
  {
    "num": "2",
    "title": "Copy a free number",
    "text": "Copy the number with its country code. Don’t enter the code twice."
  },
  {
    "num": "3",
    "title": "Request an SMS code",
    "text": "Enter the number on the website or app and request an SMS verification code."
  },
  {
    "num": "4",
    "title": "Read your message",
    "text": "Open the public inbox and refresh. If no SMS arrives, retry once or try another number."
  },
  {
    "num": "5",
    "title": "Need the number again?",
    "text": "Free numbers are shared and may be removed. Use a private rental for repeat logins."
  }
] as const

export const faqs = [
  {
    "q": "Is receiving SMS online free?",
    "a": "Yes. Public SMS numbers are free, with no sign-up or app. Private activations and rentals are paid."
  },
  {
    "q": "Where can I read incoming SMS?",
    "a": "Select a number to open its public inbox. Refresh and check the sender and time to find your SMS."
  },
  {
    "q": "Why hasn’t my SMS arrived?",
    "a": "Check the country code, wait a few minutes and refresh. Try another number if needed; some senders block shared numbers."
  },
  {
    "q": "Can support retrieve a missing code?",
    "a": "No. Support cannot retrieve undelivered SMS. Retry once or choose another number."
  },
  {
    "q": "Is SMS delivery guaranteed?",
    "a": "No. Delivery depends on the sender and network. Free numbers may also be replaced or removed."
  },
  {
    "q": "Can I use free numbers for WhatsApp or Telegram?",
    "a": "These platforms may reject shared numbers. Public codes are visible to everyone; use a private rental for accounts you want to keep."
  },
  {
    "q": "Can others read my SMS?",
    "a": "Yes. Everyone can read SMS sent to these numbers. Avoid banking codes, private accounts and password resets."
  },
  {
    "q": "Are these free numbers VoIP?",
    "a": "No. These free numbers use real SIM cards on local mobile networks. Acceptance still depends on the sender."
  },
  {
    "q": "Can I reserve a free number?",
    "a": "No. Free numbers are shared. Choose Rent Service or Rent Number for private access."
  },
  {
    "q": "Does the phone number’s country matter?",
    "a": "Yes. Some apps accept only certain country codes. Choose a supported country before requesting a code."
  }
] as const

export const offers = [
  {
    "title": "SMS Activation:\nOne Code",
    "desc": "Get one SMS code for one service, with 20 minutes of private access. Available in {{activation_countries}} countries.",
    "cta": "Get a code"
  },
  {
    "title": "Rent Service:\nOne Platform",
    "desc": "Receive repeat SMS codes from one platform. Keep the same private number for logins throughout your rental period.",
    "cta": "Rent a service"
  },
  {
    "title": "Rent Number:\nMultiple Services",
    "desc": "Receive SMS codes from multiple services. Use one private number across apps for your rental period.",
    "cta": "Rent a number"
  }
] as const
