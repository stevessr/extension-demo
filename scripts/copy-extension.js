import { promises as fs } from 'fs'
import path from 'path'

async function copyDir(src, dest) {
  try {
    const entries = await fs.readdir(src, { withFileTypes: true })
    await fs.mkdir(dest, { recursive: true })
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name)
      const destPath = path.join(dest, entry.name)
      if (entry.isDirectory()) {
        await copyDir(srcPath, destPath)
      } else {
        await fs.copyFile(srcPath, destPath)
      }
    }
  } catch (err) {
    if (err.code === 'ENOENT') return
    throw err
  }
}

async function main() {
  const projectRoot = process.cwd()
  const distDir = path.join(projectRoot, 'dist')
  const out = path.join(projectRoot, 'dist-extension')

  // clean dest
  await fs.rm(out, { recursive: true, force: true })
  await fs.mkdir(out, { recursive: true })

  // copy build output (if exists)
  await copyDir(distDir, out)

  // copy public into root of extension
  await copyDir(path.join(projectRoot, 'public'), out)

  // ensure manifest.json is at extension root
  const publicManifest = path.join(projectRoot, 'public', 'manifest.json')
  try {
    await fs.copyFile(publicManifest, path.join(out, 'manifest.json'))
  } catch (err) {
    console.warn('public/manifest.json not found, skipping')
  }

  console.log('Extension build assembled at', out)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
