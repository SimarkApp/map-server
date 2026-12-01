import { ResourceTemplate, type McpServer } from "@modelcontextprotocol/server"
import type { INoteInfo } from "./model.ts"
import { fetchJSON } from "./api.ts"

const noteDataDescription = `
A note doc, note full bodies include in 'content' key. may include links to other note.
These links follow the format '[[Note title]]' and are used to establish connections to the target notes. if include note link, use tool 'read-note-by-title' to retrieve targt notes
`

export function createResource(server: McpServer) {
  server.registerResource(
    'note',
    new ResourceTemplate('simark://note/{noteId}', { list: undefined }),
    {
      description: noteDataDescription,
      mimeType: 'application/json'
    },
    async (uri, { noteId }) => {
      const id = Array.isArray(noteId) ? noteId[0] : noteId
      if (id === undefined) {
        return {
          contents: [
            {
              uri: uri.href,
              text: "Failed to retrieve note data",
              mimeType: 'text/plain',
            },
          ],
          isError: true
        }
      }
      const note: {ok: true, data: INoteInfo } | {ok: false, msg: string} = await fetchJSON(`/note/${id}`, {})
      if (!note.ok) {
        return {
          contents: [
            {
              uri: uri.href,
              text: note.msg,
              mimeType: 'text/plain',
            },
          ],
          isError: true
        }
      }
      return {
        contents: [
          {
            uri: uri.href,
            text: JSON.stringify(note.data, null, 2),
            mimeType: 'application/json'
          }
        ],
      }
    }
  )
}
