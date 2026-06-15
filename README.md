# agents-sync

English | [繁體中文](./README.zh-TW.md)

A CLI tool that recursively scans a directory tree and copies every `AGENTS.md` it finds into a `CLAUDE.md` in the same directory.

## Background

Most AI coding agents (Cursor, Windsurf, GitHub Copilot, etc.) read project instructions from `AGENTS.md`. Claude Code, however, only reads `CLAUDE.md`. Maintaining two separate files is error-prone. This tool keeps them in sync by treating `AGENTS.md` as the single source of truth and copying it to `CLAUDE.md` wherever needed.

## Requirements

- Node.js 18+

## Installation

install directly from the repository:

```bash
git clone https://github.com/chingleel17/agents-sync.git
cd agents-sync
npm install -g .
```

## Usage

```
agents-sync <command> [options]
```

Running `agents-sync` with no arguments shows the command list.

### Commands

#### `sync`

Scan the directory tree and copy `AGENTS.md` → `CLAUDE.md` in every matching directory. Directories where `CLAUDE.md` already exists with identical content are skipped automatically.

```bash
agents-sync sync [directory] [options]
```

| Option            | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `-f`, `--force`   | Overwrite existing `CLAUDE.md` even if content differs |
| `-n`, `--dry-run` | Preview what would change without writing any files    |
| `-h`, `--help`    | Show command help                                      |

**Examples**

```bash
# Sync the current directory (and all subdirectories)
agents-sync sync

# Sync a specific project
agents-sync sync /path/to/project

# Preview changes without writing
agents-sync sync --dry-run

# Force overwrite all existing CLAUDE.md files
agents-sync sync --force

# Combine: sync a specific path and force overwrite
agents-sync sync /path/to/project --force
```

#### `list`

List every directory that contains an `AGENTS.md` file. No files are written.

```bash
agents-sync list [directory] [options]
```

| Option         | Description       |
| -------------- | ----------------- |
| `-h`, `--help` | Show command help |

**Examples**

```bash
# List in current directory
agents-sync list

# List in a specific project
agents-sync list /path/to/project
```

### Global options

| Option            | Description         |
| ----------------- | ------------------- |
| `-v`, `--version` | Show version number |
| `-h`, `--help`    | Show help           |

## Output legend

| Symbol | Status  | Meaning                                                         |
| ------ | ------- | --------------------------------------------------------------- |
| `✔`    | Copied  | `CLAUDE.md` was created                                         |
| `↻`    | Updated | Existing `CLAUDE.md` was overwritten                            |
| `–`    | Skipped | `CLAUDE.md` already exists (same content, or `--force` not set) |
| `○`    | Dry-run | Would have been copied or updated                               |

## Ignored directories

The following directories are never scanned:

`node_modules`, `.git`, `.svn`, `vendor`, `dist`, `build`, `.next`, `.nuxt`

## License

MIT
