import { relative } from 'path'

const ICONS = {
  copied:  '✔',
  updated: '↻',
  skipped: '–',
  dry:     '○',
}

const LABELS = {
  copied:  '已複製',
  updated: '已更新',
  skipped: '略過',
  dry:     '預覽',
}

/**
 * 印出同步結果摘要
 * @param {import('./syncer.js').SyncResult[]} results
 * @param {string} rootDir
 * @param {boolean} dryRun
 */
export function printReport(results, rootDir, dryRun) {
  if (results.length === 0) {
    console.log('沒有找到任何含 AGENTS.md 的目錄。')
    return
  }

  if (dryRun) {
    console.log('[預覽模式] 不會實際寫入檔案\n')
  }

  for (const r of results) {
    const icon = ICONS[r.status]
    const label = LABELS[r.status]
    const relDir = relative(rootDir, r.dir) || '.'
    const reason = r.reason ? ` (${r.reason})` : ''
    console.log(`  ${icon} [${label}] ${relDir}${reason}`)
  }

  const counts = results.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1
    return acc
  }, {})

  const parts = []
  if (counts.copied)  parts.push(`複製 ${counts.copied} 個`)
  if (counts.updated) parts.push(`更新 ${counts.updated} 個`)
  if (counts.skipped) parts.push(`略過 ${counts.skipped} 個`)
  if (counts.dry)     parts.push(`預覽 ${counts.dry} 個`)

  console.log(`\n共掃描 ${results.length} 個目錄：${parts.join('、')}`)
}
