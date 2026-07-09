'use client'

import { ArrowRight } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

// 全宽物流横幅：卡车实拍背景 + 号召性文案，放在 Products 与 WhyUs 之间做视觉过渡
export function BandSection({ t }: { t: (key: string) => string }) {
  return (
    <section className="relative py-24 bg-navy-deep overflow-hidden">
      {/* 卡车实拍背景 + 遮罩 */}
      <img
        src="/images/band-truck.jpg"
        alt="Freight truck delivering across Europe"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/60" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <ScrollAnimation>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
            {t('band.title')}
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8">{t('band.subtitle')}</p>
          <a
            href="#inquiry"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-copper text-navy-deep font-semibold rounded-xl hover:bg-copper-light transition-all duration-200"
          >
            {t('hero.cta1')}
            <ArrowRight className="w-5 h-5" />
          </a>
        </ScrollAnimation>
      </div>
    </section>
  )
}
