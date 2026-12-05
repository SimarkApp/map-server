# Simark MCP Server

An [MCP](https://modelcontextprotocol.io) server that lets AI agents read your [Simark](https://www.simark.link) notes.

It talks to the local HTTP API exposed by the Simark desktop app on `127.0.0.1`, so your notes never leave your machine — no cloud relay, no third-party service.

```
MCP client  ⇄  stdio  ⇄  this server  ⇄  HTTP 127.0.0.1:<port>  ⇄  Simark app  ⇄  local database
```

## Features

- **Read-only** — list notebooks, tags and notes; read full note content. No create, update or delete.
- **Wiki links** — resolve `[[Note Title]]` links found in note bodies with `read-note-by-title`.
- **Filters** — query notes by notebook, tags or keyword, with sorting and a result limit.
- **Local-first** — works entirely offline against the running app's local and cloud data.
- **Agent presence** — the server sends a heartbeat to Simark every 30 seconds, so the app knows an agent is connected.

## Requirements

| Requirement | Details |
|---|---|
| Node.js | `>= 24` |
| Simark | Desktop app running (macOS), with the MCP server enabled in Settings |
| Access | MCP access is available to licensed users |

## Quick start

```bash
npx -y @simarkapp/mcp-server@latest
```

Or install globally:

```bash
npm install -g @simarkapp/mcp-server
mcp-server   # binary name derives from the package name (scope stripped)
```

## Configuration

The server is configured with a single environment variable.

| Variable | Required | Description |
|---|---|---|
| `SIMARK_LOCAL_SERVER_URL` | yes | Base URL of the Simark local API, e.g. `http://127.0.0.1:30144` |

> **The port is not fixed.** Simark picks a free port in the range `30000–31999` every time it starts, so the URL changes between launches. Copy the current address from Simark's settings and update your client config whenever the app restarts.

### Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "simark": {
      "command": "npx",
      "args": ["-y", "@simarkapp/mcp-server@latest"],
      "env": {
        "SIMARK_LOCAL_SERVER_URL": "http://127.0.0.1:30144"
      }
    }
  }
}
```

### DeepSeek Harness

```yaml
- id: mcp-simark
  name: '@deepseek-ai/dsh-mcp-client'
  config:
    serverName: simark
    transport: stdio
    command: npx
    args: ['-y', '@simarkapp/mcp-server@latest']
    env: { SIMARK_LOCAL_SERVER_URL: 'http://127.0.0.1:30144' }
```

## Tools

| Tool | Description | Inputs |
|---|---|---|
| `list-notebooks` | All notebooks (folders), including nesting via `parentID` | — |
| `list-tags` | All tags, prefixed with `#` | — |
| `list-notes` | Notes matching filters, metadata + content preview | `notebookID`, `tags`, `keyword`, `sort`, `ascending`, `limit` |
| `read-note` | Full note document by ID, including `content` | `noteID` |
| `read-note-by-title` | Resolve a note by title, e.g. from a `[[wiki link]]` | `noteTitle`, `fromNoteID` |

### list-notes

Returns note metadata plus `startContent` (a preview) — **not** the full body. Call `read-note` to get `content`.

| Parameter | Default | Notes |
|---|---|---|
| `notebookID` | — | `_id` of a notebook, from `list-notebooks` |
| `tags` | `[]` | Array of tag names, e.g. `["#dev"]`; multiple tags are OR-ed |
| `keyword` | — | Keyword filter |
| `sort` | `dateUpdated` | `dateUpdated` · `dateCreated` · `title` |
| `ascending` | `true` | Return order (with the default, the most recently updated notes come first) |
| `limit` | `100` | Maximum number of notes returned |

## Resources

| URI template | Description |
|---|---|
| `simark://note/{noteId}` | Full note document as JSON, same payload as `read-note` |

Notes may contain links written as `[[Note Title]]`. Use `read-note-by-title` (passing `fromNoteID` for link context) to follow them.

## Example prompts

- "List my notebooks."
- "What notes are in `Project Task/Simark`?"
- "Summarize the note `Dev Tasks`."
- "Which notes are tagged `#骑游笔记`?"

## Limitations

- **Read-only.** Creating, editing, moving or deleting notes is not exposed.
- **The app must be running.** If Simark is closed — or the configured port is stale — every tool returns `MCP Server is offline right now, try to reconnect.` Check the port first.
- **Previews only** in `list-notes`; fetch bodies with `read-note`.

## Development

```bash
npm install
npm run build      # tsc → dist/
npm start          # run the built server
npm run startDev   # run src/main.ts directly (Node 24 type stripping)
npm run tscheck    # type-check only
```

### Project structure

```
src/
├── main.ts            # entry: creates the MCP server, registers tools/resources
├── api.ts             # HTTP client for the Simark local API
├── model.ts           # note / notebook types
├── resource.ts        # simark://note/{noteId} resource
├── session.ts         # heartbeat to the app, session end notification
└── tools/
    ├── notes.ts       # list-notes, read-note, read-note-by-title
    ├── notebooks.ts   # list-notebooks
    └── tags.ts        # list-tags
```

The server uses stdio transport and never opens a listening socket of its own.

## License

ISC
