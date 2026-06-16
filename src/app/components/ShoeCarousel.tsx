'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'

const shoes = [
  { src: '/shoes/landing-1.png', name: 'Nike Air Zoom', price: '$150' },
  { src: '/shoes/landing-2.png', name: 'Nike Free Run', price: '$120' },
  { src: '/shoes/landing-3.png', name: 'Nike Flyknit Racer', price: '$160' },
  { src: '/shoes/air-jordan-retro.png', name: 'Air Jordan 1 Retro', price: '$170' },
  { src: '/shoes/air-jordan-high.png', name: 'Air Jordan 1 High', price: '$180' },
  { src: '/shoes/lime-volt-runner.png', name: 'Lime Volt Runner', price: '$145' },
  { src: '/shoes/retro-blue.png', name: 'Air Pegasus 83 Vintage', price: '$145' },
  { src: '/shoes/zoom-fly-5.png', name: 'Nike Zoom Fly 5', price: '$160' },
  { src: '/shoes/nike-running.png', name: 'Nike Air Running', price: '$135' },
]

// Per-step absolute x offset, scale, and opacity — index = distance from center
const X_POS =    [0,   250,  460,  640,  800]
const SCALES =   [1.0, 0.80, 0.63, 0.50, 0.40]
const OPACITIES = [1.0, 0.80, 0.65, 0.50, 0.35]

export default function ShoeCarousel() {
  const [active, setActive] = useState(0)
  const busy = useRef(false)

  // Wheel-debounced navigation
  const advance = useCallback((dir: 1 | -1) => {
    if (busy.current) return
    busy.current = true
    setActive(p => (p + dir + shoes.length) % shoes.length)
    setTimeout(() => { busy.current = false }, 550)
  }, [])

  // Direct click always responds immediately
  const goTo = useCallback((i: number) => {
    setActive(i)
    busy.current = true
    setTimeout(() => { busy.current = false }, 550)
  }, [])

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      advance(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [advance])

  return (
    <div
      data-lenis-prevent
      className="relative w-full h-screen flex flex-col overflow-hidden select-none"
      style={{ backgroundColor: '#f5efe6' }}
    >
      {/* Utility bar */}
      <div className="flex items-center justify-center gap-3 py-1.5 text-[11px] tracking-wide text-gray-500 border-b border-black/5">
        <span>Find store</span>
        <span className="opacity-30">|</span>
        <span>Help</span>
        <span className="opacity-30">|</span>
        <span>Join us</span>
        <span className="opacity-30">|</span>
        <span>Join us</span>
      </div>

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-3">
        <div className="font-black text-lg leading-tight uppercase tracking-tight">
          Sole<br />Quest
        </div>

        <div className="flex items-center gap-0.5">
          {['Dynamic', 'Men', 'Women', 'Bestsellers', 'About Us'].map((tab, i) => (
            <button
              key={tab}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                i === 0
                  ? 'bg-[#c8f04a] text-black'
                  : 'text-gray-600 hover:bg-black/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="text-xl text-gray-500 px-1 hover:text-black transition-colors">≡</button>
          <button className="px-5 py-2 bg-black text-white text-sm rounded-full hover:bg-gray-800 transition-colors">
            Create account
          </button>
        </div>
      </nav>

      {/* Hero headline */}
      <div className="flex flex-col items-center gap-3 pt-5 pb-3">
        <h1
          className="text-center leading-none tracking-wide uppercase"
          style={{
            fontSize: 'clamp(46px, 6.5vw, 90px)',
            fontFamily: 'var(--font-heading)',
          }}
        >
          Scroll to Discover
        </h1>
        <button
          onClick={() => advance(1)}
          className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-base hover:bg-gray-800 transition-colors"
          aria-label="Next shoe"
        >
          ↓
        </button>
      </div>

      {/* Carousel */}
      <div className="relative flex-1 w-full">
        {/* Left panel */}
        <div className="absolute left-4 top-0 bottom-0 flex flex-col items-center justify-center gap-5 z-20">
          <button
            onClick={() => advance(-1)}
            className="text-2xl text-gray-400 hover:text-black transition-colors"
            aria-label="Previous"
          >
            ←
          </button>
          <div
            className="text-[10px] tracking-[0.4em] uppercase text-gray-400"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Scroll
          </div>
          <div className="flex flex-col gap-2">
            {['f', 't', '◎'].map((icon, idx) => (
              <button
                key={idx}
                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-[9px] text-gray-400 hover:border-black hover:text-black transition-colors"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="absolute right-4 top-0 bottom-0 flex flex-col items-center justify-center gap-5 z-20">
          <button
            onClick={() => advance(1)}
            className="text-2xl text-gray-400 hover:text-black transition-colors"
            aria-label="Next"
          >
            →
          </button>
          <div
            className="text-[10px] tracking-[0.4em] uppercase text-gray-400"
            style={{ writingMode: 'vertical-rl' }}
          >
            Scroll
          </div>
          <div className="flex flex-col gap-2">
            {['f', 't', '◎'].map((icon, idx) => (
              <button
                key={idx}
                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-[9px] text-gray-400 hover:border-black hover:text-black transition-colors"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Shoe items */}
        {shoes.map((shoe, i) => {
          let diff = i - active
          const half = Math.floor(shoes.length / 2)
          if (diff > half) diff -= shoes.length
          if (diff < -half) diff += shoes.length

          const abs = Math.abs(diff)
          if (abs >= X_POS.length) return null

          const scale = SCALES[abs]
          const x = diff >= 0 ? X_POS[abs] : -X_POS[abs]
          const opacity = OPACITIES[abs]
          const z = 10 - abs
          const isActive = abs === 0

          return (
            <div
              key={shoe.src}
              onClick={() => goTo(i)}
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '90px',
                width: 300,
                height: 280,
                transform: `translateX(calc(-50% + ${x}px)) scale(${scale})`,
                transformOrigin: 'bottom center',
                opacity,
                zIndex: z,
                transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.45s ease',
                cursor: isActive ? 'default' : 'pointer',
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={shoe.src}
                  alt={shoe.name}
                  fill
                  style={{ objectFit: 'contain' }}
                  sizes="300px"
                  priority={isActive}
                />
              </div>

              {isActive && (
                <div
                  className="absolute left-1/2 text-center pointer-events-none"
                  style={{
                    bottom: -52,
                    transform: 'translateX(-50%)',
                    whiteSpace: 'nowrap',
                    animation: 'shoeLabel 0.35s ease forwards',
                  }}
                >
                  <p className="font-semibold text-sm text-black tracking-wide">{shoe.name}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{shoe.price}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom scroll indicator */}
      <div className="flex items-center justify-center gap-3 pb-4 text-[11px] tracking-[0.3em] uppercase text-gray-400">
        <span>Scroll</span>
        <span className="inline-block w-14 h-px bg-gray-300" />
      </div>
    </div>
  )
}
