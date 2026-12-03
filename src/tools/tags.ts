import type { McpServer } from '@modelcontextprotocol/server'
import { fetchJSON } from '../api.ts'

export function registerTagTools(server: McpServer) {
  server.registerTool(
    'list-tags',
    { description: 'Retrieve a list of all tags, tag start with `#`' },
    async () => {
      const result: {ok: false, msg: string} | {ok: true, data: string[]} = await fetchJSON('/listtags/')
      if (!result.ok) {
        return {
          content: [
            {
              type: 'text',
              text: result.msg 
            }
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
