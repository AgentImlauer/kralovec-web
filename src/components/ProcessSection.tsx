'use client'

import { FileText, Search, Ship, Truck } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

export function ProcessSection({ t }: { t: (key: string) => string }) {
  const steps = [
    { icon: FileText, title: 'process.s1.title', desc: 'process.s1.desc' },
    { icon: Search, title: 'process.s2.title', desc: 'process.s2.desc' },
    { icon: Ship, title: 'process.s3.title', desc: 'process.s3.desc' },
    { icon: Truck, title: 'process.s4.title', desc: 'process.s4.desc' },
  ]

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* 标题 */}
        <ScrollAnimation className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-copper/10 text-copper-dark text-xs font-semibold mb-4">
            {t('process.tag')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">{t('process.title')}</h2>
          <p className="text-slate-500">{t('process.subtitle')}</p>
        </ScrollAnimation>

        {/* 步骤 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <ScrollAnimation key={step.title} delay={i * 120}>
              <div className="relative h-full bg-light-bg rounded-2xl p-7 border border-slate-100 hover:border-copper/30 hover:shadow-[0_12px_40px_rgba(15,44,79,0.08)] transition-all duration-200">
                {/* 步骤编号 */}
                <span className="absolute top-6 right-6 text-5xl font-bold text-slate-100">
                  {i + 1}
                </span>
                <div className="w-14 h-14 rounded-xl bg-navy flex items-center justify-center mb-5">
                  <step.icon className="w-7 h-7 text-copper" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{t(step.title)}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{t(step.desc)}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
