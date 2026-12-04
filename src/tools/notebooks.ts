import type { McpServer } from '@modelcontextprotocol/server'
import { fetchJSON } from '../api.js'
import type { INoteBookInfo } from '../model.js'

export function registerNotebookTools(server: McpServer) {
  server.registerTool(
    'list-notebooks',
    { description: 'Retrieve a list of all notebooks or note folders or note container all the same.' },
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
