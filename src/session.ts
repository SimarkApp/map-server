import crypto from 'crypto'
import type { McpServer } from '@modelcontextprotocol/server'
import { fetchJSON } from './api.js'

const HEARTBEAT_INTERVAL_MS = 30 * 1000

const serverID = crypto.randomUUID()

function sendBeat() {
  fetchJSON('/event/heartbeat/', { serverID, endsession: false })
}

function sendEndSession() {
  fetchJSON('/event/heartbeat/', { serverID, endsession: true })
}

export async function handleInitialized(server: McpServer): Promise<void> {
  const heartbeat = setInterval(() => {
    sendBeat()
  }, HEARTBEAT_INTERVAL_MS)
  heartbeat.unref()
  sendBeat()
  server.server.onclose = () => {
    clearInterval(heartbeat)
    sendEndSession()
  }
}
