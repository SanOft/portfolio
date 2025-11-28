/** @format */

import { useId, useMemo, useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ACCENT } from '../../shared/config/constants'
import './InfiniteCarousel.css'

export function InfiniteCarousel({ items = [], render }) {
  const id = useId()
  const prevBtnClass = `swiper-button-prev-${id}`
  const nextBtnClass = `swiper-button-next-${id}`
  const containerRef = useRef(null)
  const [SwiperComponents, setSwiperComponents] = useState(null)

  // Generate stable keys for items
  const itemsWithKeys = useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        _key: item.id || item.slug || item.author || `item-${index}`,
      })),
    [items]
  )

  // Lazy load Swiper when component becomes visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !SwiperComponents) {
          // setIsVisible(true)
          // Dynamically import Swiper components and styles
          Promise.all([
            import('swiper/react'),
            import('swiper/modules'),
            import('swiper/css'),
            import('swiper/css/navigation'),
          ]).then(([swiperReact, swiperModules]) => {
            setSwiperComponents({
              Swiper: swiperReact.Swiper,
              SwiperSlide: swiperReact.SwiperSlide,
              Navigation: swiperModules.Navigation,
              Autoplay: swiperModules.Autoplay,
            })
          })
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [SwiperComponents])

  // Render placeholder if not loaded yet
  if (!SwiperComponents) {
    return (
      <div ref={containerRef} className='relative w-full overflow-hidden'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          <div className='h-64 rounded-xl bg-zinc-900/50 animate-pulse' />
          <div className='h-64 rounded-xl bg-zinc-900/50 animate-pulse hidden md:block' />
          <div className='h-64 rounded-xl bg-zinc-900/50 animate-pulse hidden lg:block' />
        </div>
      </div>
    )
  }

  const { Swiper, SwiperSlide, Navigation, Autoplay } = SwiperComponents

  return (
    <div ref={containerRef} className='relative w-full overflow-hidden'>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        slidesPerGroup={1}
        loop={itemsWithKeys.length > 3}
        loopedSlides={itemsWithKeys.length}
        centeredSlides={false}
        watchOverflow={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          prevEl: `.${prevBtnClass}`,
          nextEl: `.${nextBtnClass}`,
        }}
        breakpoints={{
          // Mobile: 1 slide
          320: {
            slidesPerView: 1,
            spaceBetween: 16,
            slidesPerGroup: 1,
          },
          // Tablet: 2 slides
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
            slidesPerGroup: 1,
          },
          // Desktop: 3 slides
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
            slidesPerGroup: 1,
          },
        }}
        className='equal-height-carousel pb-2'
      >
        {itemsWithKeys.map((item) => (
          <SwiperSlide key={item._key}>{render(item)}</SwiperSlide>
        ))}
      </Swiper>

      <button
        type='button'
        className={`${prevBtnClass} absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-xl bg-zinc-900/70 p-3 shadow ring-1 ring-white/10 hover:opacity-90 min-w-11 min-h-11 flex items-center justify-center`}
        style={{ color: ACCENT }}
        aria-label='Previous'
        title='Previous'
      >
        <ChevronLeft className='h-5 w-5' />
      </button>
      <button
        type='button'
        className={`${nextBtnClass} absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-xl bg-zinc-900/70 p-3 shadow ring-1 ring-white/10 hover:opacity-90 min-w-11 min-h-11 flex items-center justify-center`}
        style={{ color: ACCENT }}
        aria-label='Next'
        title='Next'
      >
        <ChevronRight className='h-5 w-5' />
      </button>
    </div>
  )
}
