'use client'

import {
  Smartphone,
  Sofa,
  Wrench,
  Car,
  Shirt,
  Package,
  ArrowRight,
} from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

export function ProductsSection({ t }: { t: (key: string) => string }) {
  const categories = [
    { icon: Smartphone, img: '/images/prod-electronics.jpg', title: 'products.c1.title', desc: 'products.c1.desc' },
    { icon: Sofa, img: '/images/prod-home.jpg', title: 'products.c2.title', desc: 'products.c2.desc' },
    { icon: Wrench, img: '/images/prod-industrial.jpg', title: 'products.c3.title', desc: 'products.c3.desc' },
    { icon: Car, img: '/images/prod-auto.jpg', title: 'products.c4.title', desc: 'products.c4.desc' },
    { icon: Shirt, img: '/images/prod-textiles.jpg', title: 'products.c5.title', desc: 'products.c5.desc' },
    { icon: Package, img: '/images/prod-custom.jpg', title: 'products.c6.title', desc: 'products.c6.desc' },
  ]

  return (
    <section id="products" className="py-24 bg-warm-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollAnimation className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-copper/10 text-copper-dark text-xs font-semibold mb-4">
            {t('products.tag')}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">{t('products.title')}</h2>
          <p className="text-slate-500">{t('products.subtitle')}</p>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <ScrollAnimation key={cat.title} delay={i * 80}>
              <div className="group h-full bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-copper/40 hover:shadow-[0_12px_40px_rgba(15,44,79,0.08)] transition-all duration-200">
                {/* 品类实拍图 */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={t(cat.title)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-navy-deep/10" />
                </div>
                {/* 图标角标 + 文字 */}
                <div className="relative px-7 pb-7">
                  <div className="absolute -top-7 left-6 w-14 h-14 rounded-xl bg-copper flex items-center justify-center shadow-lg">
                    <cat.icon className="w-7 h-7 text-navy-deep" />
                  </div>
                  <div className="pt-10">
                    <h3 className="text-lg font-semibold text-navy mb-2">{t(cat.title)}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{t(cat.desc)}</p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* 底部提示 + CTA */}
        <ScrollAnimation className="mt-12 text-center">
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 text-copper-dark font-semibold hover:gap-3 transition-all duration-200"
          >
            {t('products.note')}
            <ArrowRight className="w-5 h-5" />
          </a>
        </ScrollAnimation>
      </div>
    </section>
  )
}
