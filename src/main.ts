#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { createResource } from './resource.ts'
import { registerTools } from './tools.ts'

function createServer() {
  const server = new McpServer({
    name: 'Simark',
    version: '1.0.0',
  })
  createResource(server)
  registerTools(server)
  return server
}

serveStdio(createServer, {
  onerror: (error) => console.error("Weather MCP Server error:", error),
});
console.error("Weather MCP Server running on stdio")


