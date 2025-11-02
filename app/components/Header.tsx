import Image from 'next/image'
import logo from '../../assets/logo.png'

export default function Header({ lang }: { lang: 'ar' | 'en' }) {
  const content = {
    ar: {
      title: 'Rainah Car',
      subtitle: (
        <>
          🚗 RINAH CAR  – خبراء العناية بالسيارات في مصر<br />
          PPF • نانو سيراميك • سمكرة ودهان • قطع غيار أصلية<br />
          سيارتك. شغفنا.
        </>
      ),
    },
    en: {
      title: 'Rainah Car',
      subtitle: (
        <>
          🚗 Rainah Car – Egyptian Car Care Experts<br />
          PPF • Nano Ceramic • Body Repair • Genuine Parts<br />
          Your Car. Our Passion.
        </>
      ),
    },
  }

  const t = content[lang]

  return (
    <header className="text-center mb-8 flex flex-col items-center gap-3">
      <Image src={logo} alt="Rainah Car" width={160} height={160} priority />
      <h1 className="text-4xl md:text-5xl font-bold mb-1 text-[#d8bb6f] drop-shadow-[0_0_10px_rgba(216,187,111,0.5)]">
        {t.title}
      </h1>
      <p className="text-gray-300 text-base md:text-lg font-medium leading-relaxed">
        {t.subtitle}
      </p>
    </header>
  )
}

