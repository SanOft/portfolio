/** @format */
/* eslint-env node */

import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const projectRoot = join(__dirname, '..')
const inputPath = join(projectRoot, 'src/assets/images/my-photo.avif')
const outputPath = join(projectRoot, 'src/assets/images/my-photo-518w.avif')

async function generateImage() {
  try {
    console.log('📸 Generating optimized hero image...')
    console.log('Input:', inputPath)
    console.log('Output:', outputPath)

    await sharp(inputPath)
      .resize(518, null, {
        // Resize to 518px width, maintain aspect ratio
        fit: 'inside',
        withoutEnlargement: true,
      })
      .avif({
        quality: 80, // High quality
        effort: 9, // Max compression effort
      })
      .toFile(outputPath)

    const stats = await sharp(outputPath).metadata()
    console.log(
      `✅ Generated: ${stats.width}x${stats.height}px at ${outputPath}`
    )
    console.log('🎉 Image optimization complete!')
  } catch (error) {
    console.error('❌ Error generating image:', error)
    // eslint-disable-next-line no-undef
    process.exit(1)
  }
}

generateImage()
