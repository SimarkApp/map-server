import type { McpServer } from '@modelcontextprotocol/server'
import { fetchJSON } from '../api.ts'
import type { INoteBookInfo } from '../model.ts'

export function registerNotebookTools(server: McpServer) {
  server.registerTool(
    'list-notebooks',
    { description: 'Retrieve a list of all notebooks' },
    async () => {
      const result: {ok: false, msg: string} | {ok: true, data: INoteBookInfo[]} = await fetchJSON('/listnotebooks/')
      if (!result.ok) {
      return {
        content: [
          {
            type: 'text',
            text: result.msg 
          },
        ],
        isError: true
      }
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result.data, null, 2)
          }
        ]
      }
    }
  )
}
