'use client'

import { ArrowRight, Play, Ship, ShieldCheck, Landmark } from 'lucide-react'

export function HeroSection({ t }: { t: (key: string) => string }) {
  const stats = [
    { icon: Ship, key: 'hero.stat1' },
    { icon: ShieldCheck, key: 'hero.stat2' },
    { icon: Landmark, key: 'hero.stat3' },
  ]

  return (
    <section className="relative min-h-screen flex items-center bg-navy-deep overflow-hidden">
      {/* 港口实拍背景大图 + 海军蓝渐变遮罩（保证文字清晰） */}
      <img
        src="/images/hero-port.jpg"
        alt="International container port"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/60" />

      {/* 背景装饰渐变 */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-navy-light/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-copper/10 rounded-full blur-3xl" />
      </div>

      {/* 贸易航线 SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          className="trade-route"
          d="M250 380 Q 600 120 950 300"
          stroke="#C8873E"
          strokeWidth="2"
          fill="none"
        />
        <circle className="pulse-node" cx="250" cy="380" r="6" fill="#E0A85C" />
        <circle className="pulse-node" cx="950" cy="300" r="6" fill="#E0A85C" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-32 w-full">
        <div className="max-w-3xl">
          {/* 徽标标签 */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-copper/20 text-copper-light text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
            {t('hero.badge')}
          </div>

          {/* 主标题 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {t('hero.title')}
            <br />
            <span className="text-copper">{t('hero.titleAccent')}</span>
          </h1>

          {/* 副标题 */}
          <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-8 max-w-2xl">
            {t('hero.subtitle')}
          </p>

          {/* 按钮 */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#inquiry"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-copper text-navy-deep font-semibold rounded-xl hover:bg-copper-light transition-all duration-200"
            >
              {t('hero.cta1')}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#process"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/5 text-white font-semibold rounded-xl border border-white/15 hover:bg-white/10 transition-all duration-200"
            >
              <Play className="w-4 h-4" />
              {t('hero.cta2')}
            </a>
          </div>

          {/* 小亮点 */}
          <div className="flex flex-wrap gap-6 mt-12">
            {stats.map((s) => (
              <div key={s.key} className="flex items-center gap-2 text-white/60 text-sm">
                <s.icon className="w-5 h-5 text-copper" />
                {t(s.key)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
