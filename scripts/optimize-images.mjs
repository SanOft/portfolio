/** @format */

import sharp from 'sharp'
import { readdir, mkdir } from 'fs/promises'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const imagesDir = join(__dirname, '../src/assets/images')
const optimizedDir = join(__dirname, '../src/assets/images-optimized')

// Images to compress and their target quality/sizes
const imagesToOptimize = {
  'sba.avif': { quality: 75, maxWidth: 1200 },
  'oxus.avif': { quality: 75, maxWidth: 1200 },
  'glsaapro.avif': { quality: 75, maxWidth: 1200 },
  'my-photo.avif': { quality: 80, maxWidth: 1280 }, // Higher quality for hero
  'saydullo.avif': { quality: 75, maxWidth: 1200 },
  'khamza.avif': { quality: 75, maxWidth: 1200 },
}

// Responsive variants for hero image
const heroVariants = [
  { width: 640, suffix: '-640w' },
  { width: 320, suffix: '-320w' },
]

// Responsive variants for project images
const projectVariants = [
  { width: 800, suffix: '-800w' },
  { width: 400, suffix: '-400w' },
  { width: 200, suffix: '-200w' },
]

async function optimizeImage(filename, options) {
  const inputPath = join(imagesDir, filename)
  const outputPath = join(optimizedDir, filename)

  try {
    const image = sharp(inputPath)
    const metadata = await image.metadata()

    console.log(`\nOptimizing ${filename}...`)
    console.log(`  Original size: ${metadata.width}x${metadata.height}`)

    // Compress and resize if needed
    await image
      .resize({
        width: Math.min(metadata.width, options.maxWidth),
        withoutEnlargement: true,
      })
      .avif({
        quality: options.quality,
        effort: 6, // 0-9, higher = better compression but slower
      })
      .toFile(outputPath)

    console.log(`  ✓ Compressed to ${outputPath}`)
    return outputPath
  } catch (error) {
    console.error(`  ✗ Failed to optimize ${filename}:`, error.message)
  }
}

async function generateResponsiveVariants(filename, variants, quality = 80) {
  const inputPath = join(imagesDir, filename)
  const baseName = filename.replace('.avif', '')

  console.log(`\nGenerating responsive variants for ${filename}...`)

  for (const variant of variants) {
    const outputFilename = `${baseName}${variant.suffix}.avif`
    const outputPath = join(optimizedDir, outputFilename)

    try {
      await sharp(inputPath)
        .resize({
          width: variant.width,
          withoutEnlargement: true,
        })
        .avif({
          quality,
          effort: 6,
        })
        .toFile(outputPath)

      console.log(`  ✓ Generated ${variant.width}w variant`)
    } catch (error) {
      console.error(`  ✗ Failed to generate ${variant.width}w:`, error.message)
    }
  }
}

async function main() {
  try {
    // Create optimized directory
    await mkdir(optimizedDir, { recursive: true })
    console.log(`Created directory: ${optimizedDir}`)

    // Optimize main images
    console.log('\n=== Optimizing Images ===')
    for (const [filename, options] of Object.entries(imagesToOptimize)) {
      await optimizeImage(filename, options)
    }

    // Generate responsive variants for hero image
    console.log('\n=== Generating Hero Image Variants ===')
    await generateResponsiveVariants('my-photo.avif', heroVariants, 80)

    // Generate responsive variants for project images
    console.log('\n=== Generating Project Image Variants ===')
    const projectImages = ['sba.avif', 'oxus.avif', 'glsaapro.avif']
    for (const img of projectImages) {
      await generateResponsiveVariants(img, projectVariants, 75)
    }

    console.log('\n✓ Image optimization complete!')
    console.log(`\nOptimized images saved to: ${optimizedDir}`)
    console.log(
      '\nNext steps:\n1. Review the optimized images\n2. Replace original images with optimized versions\n3. Update components with srcset attributes'
    )
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

main()
