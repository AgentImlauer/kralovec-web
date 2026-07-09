'use client'

import { Check, Globe2 } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

export function AboutSection({ t }: { t: (key: string) => string }) {
  const points = ['about.point1', 'about.point2', 'about.point3']

  return (
    <section id="about" className="py-24 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左侧文字 */}
          <ScrollAnimation animation="fade-in-left">
            <span className="inline-block px-3 py-1 rounded-full bg-copper/10 text-copper-dark text-xs font-semibold mb-4">
              {t('about.tag')}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6 leading-tight">
              {t('about.title')}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">{t('about.desc')}</p>

            <ul className="space-y-4">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-copper/15 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-copper-dark" />
                  </span>
                  <span className="text-slate-700">{t(p)}</span>
                </li>
              ))}
            </ul>
          </ScrollAnimation>

          {/* 右侧视觉块：真实货轮照片 + 悬浮数据卡 */}
          <ScrollAnimation animation="fade-in-right">
            <div className="relative pb-10 lg:pb-0">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(15,44,79,0.25)]">
                <img
                  src="/images/about-ship.jpg"
                  alt="Container ship being loaded at a European port"
                  className="w-full h-full object-cover"
                />
                {/* 顶部到底部的海军蓝渐变，压出层次并放置角标 */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
                <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-deep/70 backdrop-blur text-white text-xs font-medium">
                  <Globe2 className="w-4 h-4 text-copper" />
                  CN → EU
                </div>
              </div>

              {/* 悬浮数据卡 */}
              <div className="absolute -bottom-2 left-4 right-4 lg:left-8 lg:right-8 bg-white rounded-2xl shadow-[0_12px_40px_rgba(15,44,79,0.18)] px-6 py-5 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-copper-dark">12</div>
                  <div className="text-[11px] text-slate-500 mt-1">Markets</div>
                </div>
                <div className="text-center border-x border-slate-100">
                  <div className="text-2xl font-bold text-copper-dark">100+</div>
                  <div className="text-[11px] text-slate-500 mt-1">Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-copper-dark">20+</div>
                  <div className="text-[11px] text-slate-500 mt-1">Years</div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
