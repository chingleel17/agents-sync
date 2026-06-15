import { copyFile, readFile, access } from 'fs/promises'
import { constants } from 'fs'
import { join } from 'path'

/**
 * 檢查目標檔案是否與來源相同（內容比對）
 * @param {string} src
 * @param {string} dest
 * @returns {Promise<boolean>}
 */
async function isSameContent(src, dest) {
  try {
    const [srcContent, destContent] = await Promise.all([
      readFile(src, 'utf8'),
      readFile(dest, 'utf8'),
    ])
    return srcContent === destContent
  } catch {
    return false
  }
}

/**
 * @typedef {Object} SyncResult
 * @property {string} dir
 * @property {'copied' | 'skipped' | 'updated' | 'dry'} status
 * @property {string} [reason]
 */

/**
 * 將單一目錄的 AGENTS.md 同步為 CLAUDE.md
 * @param {string} dir
 * @param {{ force?: boolean, dryRun?: boolean }} opts
 * @returns {Promise<SyncResult>}
 */
export async function syncDir(dir, { force = false, dryRun = false } = {}) {
  const src = join(dir, 'AGENTS.md')
  const dest = join(dir, 'CLAUDE.md')

  const destExists = await access(dest, constants.F_OK).then(() => true).catch(() => false)

  if (destExists && !force) {
    const same = await isSameContent(src, dest)
    if (same) {
      return { dir, status: 'skipped', reason: '內容相同' }
    }
    return { dir, status: 'skipped', reason: 'CLAUDE.md 已存在，使用 --force 覆蓋' }
  }

  if (dryRun) {
    return { dir, status: 'dry', reason: destExists ? '將覆蓋 CLAUDE.md' : '將建立 CLAUDE.md' }
  }

  await copyFile(src, dest)
  return { dir, status: destExists ? 'updated' : 'copied' }
}

/**
 * 批次同步多個目錄
 * @param {string[]} dirs
 * @param {{ force?: boolean, dryRun?: boolean }} opts
 * @returns {Promise<SyncResult[]>}
 */
export async function syncAll(dirs, opts = {}) {
  return Promise.all(dirs.map(dir => syncDir(dir, opts)))
}
