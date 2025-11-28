/** @format */

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import './Preloader.css'

export function Preloader({ onComplete }) {
  const [animationComplete, setAnimationComplete] = useState(false)

  useEffect(() => {
    // Total animation duration: 2.5 seconds
    const timer = setTimeout(() => {
      setAnimationComplete(true)
      onComplete?.()
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black'
      initial={{ opacity: 1 }}
      animate={{ opacity: animationComplete ? 0 : 1 }}
      transition={{ duration: 0.5, delay: animationComplete ? 0 : 0 }}
      style={{ pointerEvents: animationComplete ? 'none' : 'all' }}
    >
      <div className='logo-container'>
        <svg
          version='1.0'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 1024 1024'
          preserveAspectRatio='xMidYMid meet'
          className='h-60 w-60'
        >
          <defs>
            {/* Clip path for S - fills from bottom to top */}
            <clipPath id='s-clip'>
              <rect x='0' y='1024' width='10240' height='10240' className='s-rect-clip' />
            </clipPath>

            {/* Clip path for J - fills from top to bottom */}
            <clipPath id='j-clip'>
              <rect x='0' y='0' width='10240' height='0' className='j-rect-clip' />
            </clipPath>

            {/* Clip path for circle - fills clockwise using rotating wedge */}
            <clipPath id='circle-clip'>
              <path d='M5120 5120 L5120 0 L10240 0 L10240 10240 L0 10240 L0 0 Z' className='circle-wedge' style={{ transformOrigin: '5120 5120' }} />
            </clipPath>
          </defs>

          {/* Circle path - base (dark) */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
          >
            <path
              d='M4880 8540 c-1030 -75 -2018 -667 -2570 -1540 -492 -778 -636 -1677 -414 -2565 213 -845 832 -1649 1621 -2102 373 -214 849 -373 1238 -412 148 -15 361 -24 384 -16 16 5 21 15 21 41 l0 34 -79 0 c-168 0 -499 44 -681 90 -478 122 -921 346 -1295 656 -540 448 -940 1053 -1114 1684 -67 244 -100 469 -108 745 -16 545 97 1038 352 1532 273 530 666 957 1170 1273 522 327 1118 500 1721 500 718 0 1358 -214 1935 -647 482 -362 857 -847 1084 -1402 136 -332 197 -617 223 -1041 l7 -115 34 -3 34 -3 -6 188 c-10 344 -72 644 -199 969 -306 787 -896 1427 -1673 1817 -295 148 -683 260 -1043 302 -155 18 -491 26 -642 15z'
              fill='#121214'
            />
          </g>

          {/* Circle path - animated (accent color) */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
            clipPath='url(#circle-clip)'
          >
            <path
              d='M4880 8540 c-1030 -75 -2018 -667 -2570 -1540 -492 -778 -636 -1677 -414 -2565 213 -845 832 -1649 1621 -2102 373 -214 849 -373 1238 -412 148 -15 361 -24 384 -16 16 5 21 15 21 41 l0 34 -79 0 c-168 0 -499 44 -681 90 -478 122 -921 346 -1295 656 -540 448 -940 1053 -1114 1684 -67 244 -100 469 -108 745 -16 545 97 1038 352 1532 273 530 666 957 1170 1273 522 327 1118 500 1721 500 718 0 1358 -214 1935 -647 482 -362 857 -847 1084 -1402 136 -332 197 -617 223 -1041 l7 -115 34 -3 34 -3 -6 188 c-10 344 -72 644 -199 969 -306 787 -896 1427 -1673 1817 -295 148 -683 260 -1043 302 -155 18 -491 26 -642 15z'
              fill='#00BD95'
            />
          </g>

          {/* S letter - base (dark) */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
          >
            <path
              d='M4145 6102 l-700 -2 -97 -97 -98 -98 0 -390 0 -390 83 -83 82 -82 615 -2 615 -3 3 -197 2 -198 -520 0 -520 0 0 85 0 85 -180 0 -180 0 0 -178 0 -177 93 -93 92 -92 700 0 700 0 102 102 103 103 0 370 0 370 -91 98 -91 97 -624 0 -624 0 0 200 0 200 520 0 520 0 0 -90 0 -90 195 0 195 0 0 193 0 192 -82 81 c-46 45 -90 83 -98 85 -8 2 -330 3 -715 1z'
              fill='#121214'
            />
          </g>

          {/* S letter - animated (accent color) with bottom-to-top clip */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
            clipPath='url(#s-clip)'
          >
            <path
              d='M4145 6102 l-700 -2 -97 -97 -98 -98 0 -390 0 -390 83 -83 82 -82 615 -2 615 -3 3 -197 2 -198 -520 0 -520 0 0 85 0 85 -180 0 -180 0 0 -178 0 -177 93 -93 92 -92 700 0 700 0 102 102 103 103 0 370 0 370 -91 98 -91 97 -624 0 -624 0 0 200 0 200 520 0 520 0 0 -90 0 -90 195 0 195 0 0 193 0 192 -82 81 c-46 45 -90 83 -98 85 -8 2 -330 3 -715 1z'
              fill='#00BD95'
            />
          </g>

          {/* J letter - base (dark) */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
          >
            <path
              d='M6032 6102 l-122 -3 2 -182 3 -182 338 -3 337 -2 0 -408 0 -407 -177 -177 -178 -178 -135 0 -135 1 -182 177 -183 177 -2 105 -3 105 -182 3 -183 2 0 -188 0 -188 284 -282 284 -282 303 0 304 0 282 283 281 282 -3 665 c-2 366 -4 668 -4 672 -1 8 -707 15 -929 10z'
              fill='#121214'
            />
          </g>

          {/* J letter - animated (accent color) with top-to-bottom clip */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
            clipPath='url(#j-clip)'
          >
            <path
              d='M6032 6102 l-122 -3 2 -182 3 -182 338 -3 337 -2 0 -408 0 -407 -177 -177 -178 -178 -135 0 -135 1 -182 177 -183 177 -2 105 -3 105 -182 3 -183 2 0 -188 0 -188 284 -282 284 -282 303 0 304 0 282 283 281 282 -3 665 c-2 366 -4 668 -4 672 -1 8 -707 15 -929 10z'
              fill='#00BD95'
            />
          </g>

          {/* Small decorative elements - animated */}
          <g
            transform='translate(0.000000,1024.000000) scale(0.100000,-0.100000)'
            stroke='none'
            className='dots-group'
          >
            <path
              d='M8356 5063 c-4 -38 -9 -82 -12 -99 -5 -30 -4 -32 30 -36 41 -5 42 -3 52 120 l7 82 -35 0 -36 0 -6 -67z'
              fill='#00BD95'
            />
            <path
              d='M8305 4724 c-9 -53 -13 -99 -9 -104 5 -4 19 -11 31 -15 18 -5 25 -1 32 17 12 31 36 176 30 181 -2 2 -18 7 -35 10 l-32 6 -17 -95z'
              fill='#00BD95'
            />
            <path
              d='M8255 4489 c-14 -39 -45 -145 -45 -155 0 -16 51 -37 62 -26 14 14 57 166 49 174 -14 15 -61 20 -66 7z'
              fill='#00BD95'
            />
            <path
              d='M8131 4109 c-31 -88 -32 -94 -15 -106 39 -28 51 -14 95 109 13 37 21 69 18 72 -3 3 -19 9 -36 12 l-30 6 -32 -93z'
              fill='#00BD95'
            />
            <path
              d='M8002 3804 l-47 -95 25 -19 c19 -15 28 -16 39 -7 18 15 91 165 91 188 0 14 -26 28 -53 29 -4 0 -28 -43 -55 -96z'
              fill='#00BD95'
            />
            <path
              d='M7888 3573 c-24 -30 -88 -144 -88 -158 0 -8 10 -20 22 -26 19 -10 25 -8 49 21 15 18 42 60 60 93 30 57 31 61 14 74 -25 18 -39 16 -57 -4z'
              fill='#00BD95'
            />
            <path
              d='M7657 3223 c-33 -42 -61 -82 -64 -89 -5 -14 33 -38 51 -31 16 6 126 141 126 155 0 10 -38 42 -50 42 -3 0 -31 -35 -63 -77z'
              fill='#00BD95'
            />
            <path
              d='M7345 3001 c-16 -10 -54 -43 -82 -74 -45 -47 -53 -62 -53 -94 0 -77 62 -132 133 -119 40 7 162 127 172 169 24 94 -86 170 -170 118z'
              fill='#00BD95'
            />
            <path
              d='M7032 2633 l-83 -67 25 -25 25 -25 75 58 c42 32 76 64 76 71 0 7 -8 22 -17 33 -18 21 -19 21 -101 -45z'
              fill='#00BD95'
            />
            <path
              d='M6745 2439 c-44 -27 -81 -54 -82 -61 -2 -7 4 -21 12 -32 13 -17 17 -16 87 23 108 61 111 64 97 95 -7 14 -17 26 -23 25 -6 0 -47 -23 -91 -50z'
              fill='#00BD95'
            />
            <path
              d='M6438 2276 c-47 -22 -89 -44 -93 -47 -3 -4 0 -18 6 -33 10 -20 17 -25 33 -20 40 13 176 84 176 93 0 5 -8 18 -17 29 -18 20 -19 19 -105 -22z'
              fill='#00BD95'
            />
            <path
              d='M6100 2142 c-52 -19 -97 -37 -99 -39 -3 -2 2 -16 10 -32 l14 -30 90 30 c117 38 120 40 108 75 -5 15 -13 29 -19 30 -5 1 -52 -14 -104 -34z'
              fill='#00BD95'
            />
            <path
              d='M5780 2054 c-134 -35 -127 -31 -122 -65 5 -35 7 -35 150 -3 73 16 73 17 70 48 -4 37 -19 41 -98 20z'
              fill='#00BD95'
            />
            <path
              d='M5380 1993 c-81 -6 -87 -9 -82 -43 4 -28 7 -30 51 -30 25 0 76 3 114 7 55 5 67 9 67 24 0 50 -9 53 -150 42z'
              fill='#00BD95'
            />
          </g>
        </svg>
      </div>
    </motion.div>
  )
}
