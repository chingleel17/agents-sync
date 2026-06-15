import { readdir, stat } from 'fs/promises'
import { join } from 'path'

const IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  '.svn',
  'vendor',
  'dist',
  'build',
  '.next',
  '.nuxt',
])

/**
 * 遞迴掃描目錄，收集所有含 AGENTS.md 的目錄路徑
 * @param {string} rootDir
 * @returns {Promise<string[]>}
 */
export async function findAgentsDirs(rootDir) {
  const results = []

  async function walk(dir) {
    let entries
    try {
      entries = await readdir(dir, { withFileTypes: true })
    } catch {
      return
    }

    let hasAgentsMd = false
    const subDirs = []

    for (const entry of entries) {
      if (entry.isFile() && entry.name === 'AGENTS.md') {
        hasAgentsMd = true
      } else if (entry.isDirectory() && !IGNORE_DIRS.has(entry.name)) {
        subDirs.push(join(dir, entry.name))
      }
    }

    if (hasAgentsMd) {
      results.push(dir)
    }

    await Promise.all(subDirs.map(walk))
  }

  await walk(rootDir)
  return results.sort()
}
