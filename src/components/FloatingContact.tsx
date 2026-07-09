'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'

// 右下角悬浮询盘按钮：滚动一段距离后出现，点击跳到询盘表单
export function FloatingContact() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href="#inquiry"
      aria-label="Send an inquiry"
      className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-copper text-navy-deep shadow-lg flex items-center justify-center hover:bg-copper-light hover:scale-105 transition-all duration-200 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  )
}
