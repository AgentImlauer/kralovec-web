'use client'

import { MapPin, Mail, Phone, Clock } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

export function ContactSection({ t }: { t: (key: string) => string }) {
  const items = [
    { icon: MapPin, label: 'contact.addressLabel', value: 'contact.address', href: null },
    {
      icon: Mail,
      label: 'contact.emailLabel',
      value: 'contact.email',
      href: `mailto:${t('contact.email')}`,
    },
    { icon: Phone, label: 'contact.phoneLabel', value: 'contact.phone', href: null },
    { icon: Clock, label: 'contact.hoursLabel', value: 'contact.hours', href: null },
  ]

  return (
    <section id="contact" className="py-24 bg-warm-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollAnimation className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-copper/10 text-copper-dark text-xs font-semibold mb-4">
            {t('contact.tag')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">{t('contact.title')}</h2>
          <p className="text-slate-500">{t('contact.subtitle')}</p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <ScrollAnimation key={item.label} delay={i * 90}>
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-100 text-center hover:shadow-[0_12px_40px_rgba(15,44,79,0.08)] transition-all duration-200">
                <div className="w-14 h-14 rounded-xl bg-copper/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-copper-dark" />
                </div>
                <div className="text-xs uppercase tracking-wide text-slate-400 mb-1.5">
                  {t(item.label)}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm font-medium text-navy hover:text-copper-dark transition-colors break-words"
                  >
                    {t(item.value)}
                  </a>
                ) : (
                  <div className="text-sm font-medium text-navy break-words">{t(item.value)}</div>
                )}
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
