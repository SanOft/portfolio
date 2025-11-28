/** @format */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import compression from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Gzip compression
    compression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024, // Only compress files > 1KB
      deleteOriginFile: false,
    }),
    // Brotli compression (better than gzip, 10-20% smaller)
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 1024,
      deleteOriginFile: false,
    }),
  ],
  build: {
    // Target modern browsers only (ES2020) - removes unnecessary polyfills
    target: 'es2020',
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Increase chunk size warning limit (default: 500)
    chunkSizeWarningLimit: 1000,
    // Module preload optimization
    modulePreload: {
      polyfill: false,
      resolveDependencies: (filename, deps) => {
        // Exclude carousel from preload - it's lazy loaded on scroll
        return deps.filter(dep => !dep.includes('vendor-carousel'))
      }
    },
    // Minification settings
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true, // Remove debugger statements
        pure_funcs: ['console.log', 'console.info', 'console.debug'], // Remove specific functions
        passes: 2, // Run compression twice for better results
      },
      mangle: {
        safari10: true, // Fix Safari 10+ bugs
      },
    },
    rollupOptions: {
      treeshake: {
        preset: 'recommended',
        moduleSideEffects: false, // Aggressive tree-shaking
      },
      output: {
        // Manual chunk splitting for better caching
        manualChunks: (id) => {
          // Vendor chunks - external dependencies
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react'
            }
            if (id.includes('framer-motion')) {
              return 'vendor-animation'
            }
            if (id.includes('swiper')) {
              return 'vendor-carousel'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
            if (id.includes('@emailjs/browser')) {
              return 'vendor-email'
            }
            if (id.includes('react-error-boundary')) {
              return 'vendor-error'
            }
            // Other node_modules go to vendor
            return 'vendor'
          }

          // Application code splitting by layer
          // Sections - heavy content sections
          if (id.includes('/sections/')) {
            return 'app-sections'
          }
          // Widgets - reusable complex components
          if (id.includes('/widgets/')) {
            return 'app-widgets'
          }
          // Features - business logic features
          if (id.includes('/features/')) {
            return 'app-features'
          }
          // Shared utilities loaded on demand
          if (id.includes('/shared/')) {
            return 'app-shared'
          }
        },
      },
    },
  },
  // Optimize dependencies
  optimizeDeps: {
    esbuildOptions: {
      target: 'es2020', // Match build target
    },
  },
  // CSS optimization
  css: {
    devSourcemap: false, // Disable source maps in production
  },
})
