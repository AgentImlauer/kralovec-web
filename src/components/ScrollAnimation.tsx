'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

// 元素滚动进入视口时触发淡入动画（配合 globals.css 的 .fade-in-* 样式）
export function ScrollAnimation({
  children,
  animation = 'fade-in-up',
  delay = 0,
  className = '',
}: {
  children: ReactNode
  animation?: 'fade-in-up' | 'fade-in-left' | 'fade-in-right'
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // 若用户偏好"减少动画"，直接显示，不做淡入
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    // 若元素挂载时已经进入视口、或已被滚动越过（如深链 #inquiry、快速滚动），
    // 直接显示，避免它再也不会进入视口而永久卡在隐藏状态。
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      // threshold 0 + rootMargin：只要底部边缘稍微进入视口就触发，更灵敏
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    )
    observer.observe(el)

    // 安全兜底：极端情况下 2 秒后强制显示，绝不让内容永久隐藏
    const fallback = setTimeout(() => setVisible(true), 2000)

    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`${animation} ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
