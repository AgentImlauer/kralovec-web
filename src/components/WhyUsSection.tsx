'use client'

import { Building2, ShieldCheck, BadgeCheck, Languages } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

export function WhyUsSection({ t }: { t: (key: string) => string }) {
  const features = [
    { icon: Building2, title: 'whyus.f1.title', desc: 'whyus.f1.desc' },
    { icon: ShieldCheck, title: 'whyus.f2.title', desc: 'whyus.f2.desc' },
    { icon: BadgeCheck, title: 'whyus.f3.title', desc: 'whyus.f3.desc' },
    { icon: Languages, title: 'whyus.f4.title', desc: 'whyus.f4.desc' },
  ]

  return (
    <section id="whyus" className="py-24 bg-navy-deep">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollAnimation className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-copper/15 text-copper-light text-xs font-semibold mb-4">
            {t('whyus.tag')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">{t('whyus.title')}</h2>
          <p className="text-white/60">{t('whyus.subtitle')}</p>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <ScrollAnimation key={f.title} delay={i * 100}>
              <div className="flex gap-5 h-full bg-white/5 rounded-2xl p-7 border border-white/10 hover:border-copper/30 transition-all duration-200">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-copper/15 flex items-center justify-center">
                  <f.icon className="w-7 h-7 text-copper-light" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{t(f.title)}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{t(f.desc)}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
