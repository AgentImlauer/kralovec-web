'use client'

import { Logo } from './Logo'

export function Footer({ t }: { t: (key: string) => string }) {
  const exploreLinks = [
    { key: 'nav.about', href: '#about' },
    { key: 'nav.process', href: '#process' },
    { key: 'nav.products', href: '#products' },
    { key: 'nav.markets', href: '#markets' },
  ]

  const year = 2026 // 占位年份，之后可改为动态

  return (
    <footer className="bg-navy-deep border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* 品牌 */}
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-white/50 leading-relaxed mt-4 max-w-sm">
              {t('footer.tagline')}
            </p>
          </div>

          {/* 导航 */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">{t('footer.explore')}</h4>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-copper-light transition-colors"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系 */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">{t('footer.reach')}</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li>
                <a
                  href={`mailto:${t('contact.email')}`}
                  className="hover:text-copper-light transition-colors"
                >
                  {t('contact.email')}
                </a>
              </li>
              <li>{t('contact.phone')}</li>
              <li>{t('contact.address')}</li>
            </ul>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {year} Kralovec AI sp. z o.o. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
