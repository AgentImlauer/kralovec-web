'use client'

import { useState, type FormEvent } from 'react'
import { Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

// Web3Forms 访问密钥（在 .env.local 里配置 NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY）
// 该密钥是可公开的公钥，专为前端使用；去 https://web3forms.com 用公司邮箱免费获取
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ''

export function InquirySection({ t }: { t: (key: string) => string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    country: '',
    product: '',
    message: '',
    // 蜜罐字段：真人不会填，被机器人填了就丢弃，用于反垃圾
    botcheck: '',
  })

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New inquiry from ${form.name || 'the website'}`,
          from_name: 'Kralovec AI Website',
          // 询盘内容字段
          name: form.name,
          company: form.company,
          email: form.email,
          country: form.country,
          products: form.product,
          message: form.message,
          botcheck: form.botcheck,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
      } else {
        setStatus('error')
        console.error('Web3Forms 提交失败：', data.message)
      }
    } catch (err) {
      setStatus('error')
      console.error('询盘提交异常：', err)
    }
  }

  // 输入框统一样式：提示词完整单行显示，控件足够宽
  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20 transition-all'

  return (
    <section id="inquiry" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* 左侧文案 */}
          <ScrollAnimation animation="fade-in-left" className="lg:sticky lg:top-28">
            <span className="inline-block px-3 py-1 rounded-full bg-copper/10 text-copper-dark text-xs font-semibold mb-4">
              {t('inquiry.tag')}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4 leading-tight">
              {t('inquiry.title')}
            </h2>
            <p className="text-slate-500 leading-relaxed">{t('inquiry.subtitle')}</p>
          </ScrollAnimation>

          {/* 右侧表单 */}
          <ScrollAnimation animation="fade-in-right">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center bg-light-bg rounded-3xl p-12 border border-slate-100 min-h-[400px]">
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-5" />
                <p className="text-lg font-semibold text-navy max-w-sm">
                  {t('inquiry.success')}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-light-bg rounded-3xl p-6 sm:p-8 border border-slate-100 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* 姓名（必填） */}
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      {t('inquiry.name')} <span className="text-copper-dark">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder={t('inquiry.namePh')}
                      className={inputClass}
                    />
                  </div>

                  {/* 公司 */}
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      {t('inquiry.company')}{' '}
                      <span className="text-slate-400 font-normal">({t('inquiry.optional')})</span>
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={handleChange('company')}
                      placeholder={t('inquiry.companyPh')}
                      className={inputClass}
                    />
                  </div>

                  {/* 邮箱（必填） */}
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      {t('inquiry.email')} <span className="text-copper-dark">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder={t('inquiry.emailPh')}
                      className={inputClass}
                    />
                  </div>

                  {/* 国家 */}
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      {t('inquiry.country')}{' '}
                      <span className="text-slate-400 font-normal">({t('inquiry.optional')})</span>
                    </label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={handleChange('country')}
                      placeholder={t('inquiry.countryPh')}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* 感兴趣的产品 */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    {t('inquiry.product')}
                  </label>
                  <input
                    type="text"
                    value={form.product}
                    onChange={handleChange('product')}
                    placeholder={t('inquiry.productPh')}
                    className={inputClass}
                  />
                </div>

                {/* 留言（必填） */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">
                    {t('inquiry.message')} <span className="text-copper-dark">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder={t('inquiry.messagePh')}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* 蜜罐字段：隐藏，真人看不到也不会填，仅用于拦截机器人 */}
                <input
                  type="text"
                  name="botcheck"
                  value={form.botcheck}
                  onChange={handleChange('botcheck')}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {/* 失败提示条 */}
                {status === 'error' && (
                  <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-700">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{t('inquiry.error')}</span>
                  </div>
                )}

                {/* 提交按钮 */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-copper text-navy-deep font-semibold rounded-xl hover:bg-copper-light transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t('inquiry.sending')}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t('inquiry.submit')}
                    </>
                  )}
                </button>
              </form>
            )}
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
