'use client'

import { MapPin } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

export function MarketsSection({ t }: { t: (key: string) => string }) {
  // 六个核心市场（旗帜用 emoji，之后可替换为图标）
  const markets = [
    { flag: '🇺🇦', key: 'markets.ua' },
    { flag: '🇵🇱', key: 'markets.pl' },
    { flag: '🇩🇪', key: 'markets.de' },
    { flag: '🇫🇷', key: 'markets.fr' },
    { flag: '🇪🇸', key: 'markets.es' },
    { flag: '🇮🇹', key: 'markets.it' },
  ]

  return (
    <section id="markets" className="py-24 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollAnimation className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-copper/10 text-copper-dark text-xs font-semibold mb-4">
            {t('markets.tag')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">{t('markets.title')}</h2>
          <p className="text-slate-500">{t('markets.subtitle')}</p>
        </ScrollAnimation>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {markets.map((m, i) => (
            <ScrollAnimation key={m.key} delay={i * 70}>
              <div className="flex flex-col items-center justify-center bg-white rounded-2xl py-8 px-4 border border-slate-100 hover:border-copper/40 hover:shadow-[0_12px_40px_rgba(15,44,79,0.08)] transition-all duration-200">
                <span className="text-4xl mb-3" aria-hidden="true">
                  {m.flag}
                </span>
                <span className="text-sm font-semibold text-navy text-center">{t(m.key)}</span>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation className="mt-10 text-center">
          <p className="inline-flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="w-4 h-4 text-copper-dark" />
            {t('markets.note')}
          </p>
        </ScrollAnimation>
      </div>
    </section>
  )
}
