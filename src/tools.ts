import type { McpServer } from "@modelcontextprotocol/server"
import { z } from 'zod'
import type { INoteInfo } from "./model.ts"
import { fetchJSON } from "./api.ts"

export function registerTools(server: McpServer) {
  server.registerTool(
    'read-note-by-title',
    {
      description: `This tool is primarily designed to assist in extracting note links—such as '[[note title]]'—from the content of your notes,
and then using those "note titles" to retrieve the full note documents.
`,
      inputSchema: z.object({
        noteTitle: z
          .string()
          .describe(`title of the note, it can be found within the note content in the form of a note link, formatted as [[note title]] without [[]]`,
          ),
        fromNoteID: z
            .string()
            .describe(`If using a title extracted from a note link within a note's content—to retrieve the content of another note, must also include the ID of the source note (i.e., the '_id' field from the note document).`)
        })
    },
    async ({noteTitle, fromNoteID}: {noteTitle: string, fromNoteID: string}) => {
      const note: {ok: true, data: INoteInfo} | {ok: false, msg: string} = await fetchJSON(`/notetitle/${encodeURI(noteTitle)}`, {fromNoteID})
      if (!note.ok) {
        return {
          content: [
            {
              text: note.msg,
              type: 'text' as const,
            },
          ],
          isError: true
        }
      }
      return {
        content: [
          {
            text: JSON.stringify(note.data, null, 2),
            type: 'text' as const,
          }
        ],
      }
    }
  )

}
