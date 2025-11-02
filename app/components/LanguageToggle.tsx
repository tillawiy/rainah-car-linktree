'use client'

import { FiGlobe } from 'react-icons/fi'
import { useLanguage } from '../contexts/LanguageContext'

export default function LanguageToggle() {
  const { lang, toggleLanguage } = useLanguage()

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-transparent hover:bg-[#d8bb6f]/10 border border-[#d8bb6f]/30 hover:border-[#d8bb6f]/50 backdrop-blur-sm transition-all duration-200 text-sm font-medium text-[#d8bb6f]"
      aria-label="Toggle language"
    >
      <FiGlobe className="w-4 h-4" />
      <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
    </button>
  )
}

