#!/usr/bin/env node
import { resolve } from 'path'
import { findAgentsDirs } from '../src/scanner.js'
import { syncAll } from '../src/syncer.js'
import { printReport } from '../src/reporter.js'

const VERSION = '1.0.0'

// ── 說明文字 ────────────────────────────────────────────────

const HELP_ROOT = `
agents-sync v${VERSION}
將目錄樹中所有 AGENTS.md 複製一份為 CLAUDE.md

用法：
  agents-sync <指令> [選項]

指令：
  sync    掃描目錄並執行同步
  list    列出所有含 AGENTS.md 的目錄（不寫入任何檔案）

全域選項：
  -v, --version   顯示版本號
  -h, --help      顯示此說明

執行 agents-sync <指令> --help 查看各指令的詳細說明。
`.trim()

const HELP_SYNC = `
agents-sync sync [目錄] [選項]

掃描目錄樹，將每個含 AGENTS.md 的目錄複製一份 CLAUDE.md。
若 CLAUDE.md 已存在且內容相同則自動略過。

引數：
  目錄            掃描起始目錄（預設為當前目錄）

選項：
  -f, --force     強制覆蓋已存在的 CLAUDE.md
  -n, --dry-run   預覽模式，只顯示會異動的項目，不實際寫入
  -h, --help      顯示此說明

範例：
  agents-sync sync
  agents-sync sync /path/to/project
  agents-sync sync --dry-run
  agents-sync sync --force
  agents-sync sync /path/to/project --force
`.trim()

const HELP_LIST = `
agents-sync list [目錄] [選項]

列出目錄樹中所有含 AGENTS.md 的目錄，不寫入任何檔案。

引數：
  目錄            掃描起始目錄（預設為當前目錄）

選項：
  -h, --help      顯示此說明

範例：
  agents-sync list
  agents-sync list /path/to/project
`.trim()

// ── 子指令處理 ───────────────────────────────────────────────

async function cmdSync(args) {
  let force = false
  let dryRun = false
  let targetDir = process.cwd()

  for (const arg of args) {
    if (arg === '-f' || arg === '--force') { force = true; continue }
    if (arg === '-n' || arg === '--dry-run') { dryRun = true; continue }
    if (arg === '-h' || arg === '--help') { console.log(HELP_SYNC); return }
    if (arg.startsWith('-')) { console.error(`未知選項：${arg}`); process.exit(1) }
    targetDir = resolve(arg)
  }

  console.log(`掃描目錄：${targetDir}\n`)
  const dirs = await findAgentsDirs(targetDir)
  const results = await syncAll(dirs, { force, dryRun })
  printReport(results, targetDir, dryRun)
}

async function cmdList(args) {
  let targetDir = process.cwd()

  for (const arg of args) {
    if (arg === '-h' || arg === '--help') { console.log(HELP_LIST); return }
    if (arg.startsWith('-')) { console.error(`未知選項：${arg}`); process.exit(1) }
    targetDir = resolve(arg)
  }

  console.log(`掃描目錄：${targetDir}\n`)
  const dirs = await findAgentsDirs(targetDir)

  if (dirs.length === 0) {
    console.log('沒有找到任何含 AGENTS.md 的目錄。')
    return
  }

  const { relative } = await import('path')
  for (const dir of dirs) {
    const rel = relative(targetDir, dir) || '.'
    console.log(`  ${rel}`)
  }
  console.log(`\n共找到 ${dirs.length} 個目錄。`)
}

// ── 主程式 ───────────────────────────────────────────────────

async function main() {
  const args = process.argv.slice(2)
  const cmd = args[0]
  const rest = args.slice(1)

  if (cmd === '-v' || cmd === '--version') {
    console.log(`agents-sync v${VERSION}`)
    return
  }

  if (!cmd || cmd === '-h' || cmd === '--help') {
    console.log(HELP_ROOT)
    return
  }

  switch (cmd) {
    case 'sync': return await cmdSync(rest)
    case 'list': return await cmdList(rest)
    default:
      console.error(`未知指令：${cmd}`)
      console.error(`執行 agents-sync --help 查看可用指令。`)
      process.exit(1)
  }
}

main().catch(err => {
  console.error('執行失敗：', err.message)
  process.exit(1)
})
