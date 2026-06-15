# agents-sync

English | [繁體中文](./README.zh-TW.md)

遞迴掃描目錄樹，將每個找到的 `AGENTS.md` 複製一份為同目錄下的 `CLAUDE.md`。

## 背景

多數 AI 程式碼助理（Cursor、Windsurf、GitHub Copilot 等）從 `AGENTS.md` 讀取專案指令；但 Claude Code 只讀取 `CLAUDE.md`。手動維護兩份內容相同的檔案很容易造成不一致。此工具以 `AGENTS.md` 為唯一來源，自動將它複製為各處的 `CLAUDE.md`，讓兩者永遠保持同步。

## 環境需求

- Node.js 18+

## 安裝

直接從儲存庫安裝：

```bash
git clone https://github.com/chingleel17/agents-sync.git
cd agents-sync
npm install -g .
```

## 使用方式

```
agents-sync <指令> [選項]
```

不加任何引數直接執行 `agents-sync` 會顯示指令列表。

### 指令

#### `sync`

掃描目錄樹，在每個含有 `AGENTS.md` 的目錄中複製一份 `CLAUDE.md`。若 `CLAUDE.md` 已存在且內容相同，該目錄會自動略過。

```bash
agents-sync sync [目錄] [選項]
```

| 選項              | 說明                                       |
| ----------------- | ------------------------------------------ |
| `-f`, `--force`   | 強制覆蓋已存在的 `CLAUDE.md`，即使內容不同 |
| `-n`, `--dry-run` | 預覽模式，只顯示會異動的項目，不實際寫入   |
| `-h`, `--help`    | 顯示指令說明                               |

**範例**

```bash
# 同步當前目錄（含所有子目錄）
agents-sync sync

# 同步指定專案目錄
agents-sync sync /path/to/project

# 預覽變更，不寫入任何檔案
agents-sync sync --dry-run

# 強制覆蓋所有 CLAUDE.md
agents-sync sync --force

# 組合：指定路徑並強制覆蓋
agents-sync sync /path/to/project --force
```

#### `list`

列出所有含 `AGENTS.md` 的目錄，不寫入任何檔案。

```bash
agents-sync list [目錄] [選項]
```

| 選項           | 說明         |
| -------------- | ------------ |
| `-h`, `--help` | 顯示指令說明 |

**範例**

```bash
# 列出當前目錄下的結果
agents-sync list

# 列出指定專案目錄下的結果
agents-sync list /path/to/project
```

### 全域選項

| 選項              | 說明       |
| ----------------- | ---------- |
| `-v`, `--version` | 顯示版本號 |
| `-h`, `--help`    | 顯示說明   |

## 輸出符號說明

| 符號 | 狀態   | 說明                                               |
| ---- | ------ | -------------------------------------------------- |
| `✔`  | 已複製 | 成功建立 `CLAUDE.md`                               |
| `↻`  | 已更新 | 已覆蓋原有的 `CLAUDE.md`                           |
| `–`  | 略過   | `CLAUDE.md` 已存在（內容相同，或未使用 `--force`） |
| `○`  | 預覽   | 若非預覽模式，此項目將會被複製或更新               |

## 忽略的目錄

以下目錄在掃描時會自動跳過：

`node_modules`、`.git`、`.svn`、`vendor`、`dist`、`build`、`.next`、`.nuxt`

## 授權

MIT
