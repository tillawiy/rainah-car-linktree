'use client'

import { ReactNode } from 'react'
import { IconType } from 'react-icons'

interface LinkButtonProps {
  href: string
  icon?: IconType
  children: ReactNode
  variant?: 'primary' | 'secondary'
  external?: boolean
}

export default function LinkButton({
  href,
  icon: Icon,
  children,
  variant = 'primary',
  external = true,
}: LinkButtonProps) {
  const baseClasses =
    'w-full max-w-md mx-auto flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-medium text-lg transition-all duration-200 transform hover:scale-105 active:scale-95'

  const variantClasses = {
    primary:
      'bg-[#d8bb6f] hover:bg-[#c7a85e] text-black font-semibold shadow-lg shadow-[#d8bb6f]/40 hover:shadow-[#d8bb6f]/60',
    secondary:
      'bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white font-medium border-2 border-[#d8bb6f]/40 hover:border-[#d8bb6f]/60 hover:bg-[#d8bb6f]/10',
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}
      <span>{children}</span>
    </a>
  )
}

