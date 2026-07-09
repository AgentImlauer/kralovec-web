'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { type Locale, locales } from '@/i18n/locales'

const navLinks = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.process', href: '#process' },
  { key: 'nav.products', href: '#products' },
  { key: 'nav.whyus', href: '#whyus' },
  { key: 'nav.markets', href: '#markets' },
  { key: 'nav.contact', href: '#contact' },
]

export function Navbar({
  t,
  locale,
  setLocale,
}: {
  t: (key: string) => string
  locale: Locale
  setLocale: (l: Locale) => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'navbar-scrolled' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 sm:h-20">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <Logo />
        </a>

        {/* 桌面端导航 */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors whitespace-nowrap"
            >
              {t(link.key)}
            </a>
          ))}

          {/* 语言切换 */}
          <div className="flex items-center gap-1 ml-2">
            {(Object.keys(locales) as Locale[]).map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  locale === l
                    ? 'bg-copper/20 text-copper border border-copper/40'
                    : 'text-white/50 hover:text-white/80 border border-transparent'
                }`}
              >
                {locales[l]}
              </button>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#inquiry"
            className="ml-2 px-5 py-2 bg-copper text-navy-deep text-sm font-semibold rounded-lg hover:bg-copper-light transition-all duration-200 whitespace-nowrap"
          >
            {t('nav.inquiry')}
          </a>
        </div>

        {/* 移动端汉堡按钮 */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 移动端菜单 */}
      {menuOpen && (
        <div className="lg:hidden bg-navy-deep/95 backdrop-blur-md border-t border-copper/10">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm text-white/80 hover:text-white py-2"
              >
                {t(link.key)}
              </a>
            ))}

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
              {(Object.keys(locales) as Locale[]).map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    setLocale(l)
                    setMenuOpen(false)
                  }}
                  className={`text-xs px-3 py-1.5 rounded ${
                    locale === l ? 'bg-copper/20 text-copper' : 'text-white/50'
                  }`}
                >
                  {locales[l]}
                </button>
              ))}
            </div>

            <a
              href="#inquiry"
              onClick={() => setMenuOpen(false)}
              className="block text-center px-5 py-2.5 bg-copper text-navy-deep text-sm font-semibold rounded-lg"
            >
              {t('nav.inquiry')}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
