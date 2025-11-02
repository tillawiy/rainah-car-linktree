'use client'

import {
  FiHome,
  FiInstagram,
  FiMessageCircle,
  FiShoppingBag,
} from 'react-icons/fi'
import { useLanguage } from './contexts/LanguageContext'
import Header from './components/Header'
import LinkButton from './components/LinkButton'
import LanguageToggle from './components/LanguageToggle'
import Background3D from './components/Background3D'

export default function Home() {
  const { lang } = useLanguage()

  const content = {
    ar: {
      mainWebsite: 'الموقع الرئيسي',
      bookAppointment: 'احجز موعد',
      shopParts: 'طلب قطع الغيار',
      whatsapp: 'تواصل عبر واتساب',
      instagram: 'تابعنا على إنستغرام',
      footer: 'جميع الحقوق محفوظة © 2025 راينا كار',
    },
    en: {
      mainWebsite: 'Main Website',
      bookAppointment: 'Book Appointment',
      shopParts: 'Order Car Parts',
      whatsapp: 'Contact via WhatsApp',
      instagram: 'Follow us on Instagram',
      footer: 'All rights reserved © 2025 Rainah Car',
    },
  }

  const t = content[lang]

  const phoneNumber = '01029969195'
  const whatsappUrl = `https://wa.me/2${phoneNumber}`
  const instagramUrl = 'https://www.instagram.com/rainah_car/'
  const mainWebsiteUrl = 'https://rainah-car.vercel.app/'
  const bookingUrl = 'https://rainah-car.vercel.app/ar/booking'
  const partsUrl = 'https://rainah-car.vercel.app/ar/parts'

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      <Background3D />
      <div className="w-full max-w-lg relative z-10">
        {/* Language Toggle */}
        <div className="flex justify-end mb-8">
          <LanguageToggle />
        </div>

        {/* Header */}
        <Header lang={lang} />

        {/* Main Links */}
        <div className="space-y-4 mb-8">
          <LinkButton href={mainWebsiteUrl} icon={FiHome} variant="primary">
            {t.mainWebsite}
          </LinkButton>

          <LinkButton
            href={bookingUrl}
            icon={FiMessageCircle}
            variant="primary"
          >
            {t.bookAppointment}
          </LinkButton>

          <LinkButton
            href={partsUrl}
            icon={FiShoppingBag}
            variant="primary"
          >
            {t.shopParts}
          </LinkButton>
        </div>

        {/* Social Links */}
        <div className="space-y-4 mb-8">
          <LinkButton
            href={whatsappUrl}
            icon={FiMessageCircle}
            variant="secondary"
          >
            {t.whatsapp}
          </LinkButton>

          <LinkButton href={instagramUrl} icon={FiInstagram} variant="secondary">
            {t.instagram}
          </LinkButton>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-8">
          <p>{t.footer}</p>
        </footer>
      </div>
    </main>
  )
}

