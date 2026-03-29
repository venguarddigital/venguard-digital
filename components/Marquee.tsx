interface MarqueeProps {
  items: string[]
  speed?: number
}

export function Marquee({ items, speed = 30 }: MarqueeProps) {
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden" aria-hidden="true">
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, #0A0A0A 0%, transparent 100%)',
        }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(270deg, #0A0A0A 0%, transparent 100%)',
        }}
      />

      <div
        className="flex items-center gap-12 whitespace-nowrap"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          width: 'max-content',
        }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-[#A0A0A0] text-sm font-medium tracking-wider uppercase">
              {item}
            </span>
            <span
              className="w-1 h-1 rounded-full flex-shrink-0"
              style={{
                background: 'rgba(0,212,255,0.4)',
                boxShadow: '0 0 6px rgba(0,212,255,0.6)',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
