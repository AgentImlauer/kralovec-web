// Kralovec AI 品牌标识：Node K（节点网络字母 K）+ 文字标
// dark=true 用于浅色背景（如某些浅色区块）；默认用于深色导航栏 / 页脚

export function Logo({ dark = false }: { dark?: boolean }) {
  // 根据背景决定配色
  const textColor = dark ? 'text-navy' : 'text-white'
  const edge = dark ? '#0F2C4F' : '#5B7A9E' // 连线（浅背景用深海军蓝，深背景用浅蓝灰）
  const node = dark ? '#C8873E' : '#E0A85C' // 外围节点（铜色系）
  const coreFill = dark ? '#0F2C4F' : '#FFFFFF' // 中心节点主体
  const coreDot = dark ? '#E0A85C' : '#C8873E' // 中心节点里的小点

  return (
    <span className="flex items-center gap-2.5 select-none">
      {/* Node K 图标：K 由节点 + 连线构成，呼应 “AI / 连接” */}
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" className="flex-shrink-0" aria-hidden="true">
        <g stroke={edge} strokeWidth="3.4" strokeLinecap="round">
          <line x1="18" y1="13" x2="18" y2="51" />
          <line x1="18" y1="32" x2="44" y2="13" />
          <line x1="18" y1="32" x2="45" y2="51" />
        </g>
        <g fill={node}>
          <circle cx="18" cy="13" r="4.6" />
          <circle cx="18" cy="51" r="4.6" />
          <circle cx="44" cy="13" r="4.6" />
          <circle cx="45" cy="51" r="4.6" />
        </g>
        <circle cx="18" cy="32" r="5.6" fill={coreFill} />
        <circle cx="18" cy="32" r="2.4" fill={coreDot} />
      </svg>

      {/* 文字标：KRALOVEC + 铜色 AI */}
      <span className={`text-lg font-bold tracking-wide ${textColor}`}>
        KRALOVEC<span className="text-copper ml-1">AI</span>
      </span>
    </span>
  )
}
