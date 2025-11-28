/** @format */
/* eslint-env node */

import sharp from 'sharp'
import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const projectRoot = join(__dirname, '..')

// Read existing logo PNG (gold SJ logo)
const logoPath = join(projectRoot, 'public/sj-logo.png')
const logoBuffer = readFileSync(logoPath)

// Icon sizes for different platforms
const iconSizes = [
  { size: 16, name: 'favicon-16x16.png' }, // Browser tab (small)
  { size: 32, name: 'favicon-32x32.png' }, // Browser tab (standard)
  { size: 180, name: 'apple-touch-icon.png' }, // iOS home screen
  { size: 192, name: 'android-chrome-192x192.png' }, // Android
  { size: 512, name: 'android-chrome-512x512.png' }, // Android splash
]

async function generateIcons() {
  console.log('🎨 Generating favicon and touch icons...\n')

  for (const { size, name } of iconSizes) {
    const outputPath = join(projectRoot, 'public', name)

    await sharp(logoBuffer)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }, // White background
      })
      .png({
        quality: 100,
        compressionLevel: 9,
      })
      .toFile(outputPath)

    console.log(`✅ Generated: ${name} (${size}x${size}px)`)
  }

  // Also create a favicon.ico with multiple sizes embedded
  console.log('\n📦 Creating favicon.ico with multiple sizes...')

  const icoPath = join(projectRoot, 'public', 'favicon.ico')

  // Generate 32x32 as favicon.ico (most common)
  await sharp(logoBuffer)
    .resize(32, 32, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    })
    .png()
    .toFile(icoPath.replace('.ico', '-temp.png'))

  // Note: Sharp doesn't support ICO format directly
  // The PNG will work as favicon in modern browsers
  console.log(
    '✅ Generated: favicon-temp.png (use this or convert to .ico online)'
  )

  console.log('\n🎉 Icon generation complete!')
  console.log('\nGenerated icons:')
  console.log('  - favicon-16x16.png (browser tab, small)')
  console.log('  - favicon-32x32.png (browser tab, standard)')
  console.log('  - apple-touch-icon.png (iOS home screen)')
  console.log('  - android-chrome-192x192.png (Android)')
  console.log('  - android-chrome-512x512.png (Android splash)')
}

generateIcons().catch((error) => {
  console.error('❌ Error generating icons:', error)
  // eslint-disable-next-line no-undef
  process.exit(1)
})
