/** @format */

import { useState, useEffect } from 'react'

/**
 * Progressive image component with blur-up effect
 * Displays a blurred placeholder while the full image loads
 */
export function ProgressiveImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  placeholderSrc = null, // Optional: tiny base64 or small image
  fetchPriority, // For LCP images: 'high', 'low', 'auto'
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    // Intersection Observer for lazy loading
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '50px' } // Start loading 50px before visible
    )

    const element = document.getElementById(`img-${src}`)
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [src])

  // Preload image
  useEffect(() => {
    if (!isInView) return

    const img = new Image()
    if (srcSet) img.srcset = srcSet
    if (sizes) img.sizes = sizes
    img.src = src

    img.onload = () => {
      setIsLoaded(true)
    }
  }, [isInView, src, srcSet, sizes])

  return (
    <div
      id={`img-${src}`}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {/* Placeholder blur effect */}
      {!isLoaded && (
        <div
          className='absolute inset-0 animate-pulse bg-zinc-800'
          style={{
            backgroundImage: placeholderSrc
              ? `url(${placeholderSrc})`
              : 'linear-gradient(to bottom, #27272a, #18181b)',
            backgroundSize: 'cover',
            filter: 'blur(20px)',
            transform: 'scale(1.1)', // Prevent blur edge artifacts
          }}
        />
      )}

      {/* Actual image */}
      {isInView && (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          fetchPriority={fetchPriority}
          className={`${className} transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
          {...props}
        />
      )}
    </div>
  )
}
