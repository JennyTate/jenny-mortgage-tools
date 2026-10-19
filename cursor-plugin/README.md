# Mortgage Tools by Jenny: Cursor plugin

Cursor plugin that connects the agent to Mortgage Tools by Jenny, a remote MCP server with six read-only Canadian mortgage calculators. The plugin holds configuration only: `mcp.json` points at the official address and nothing else.

```json
{
  "mcpServers": {
    "mortgage-tools-by-jenny": {
      "type": "http",
      "url": "https://mcp.jenny.mortgage/mcp"
    }
  }
}
```

No sign-in, no account, no API key. The only official endpoint is https://mcp.jenny.mortgage/mcp

The server's `tools/list` response is the source of truth for tool names and inputs. Results are educational scenarios, not advice, an approval or a lender quote.

Publisher: Jenny Tate, Mortgage Agent Level 1, FSRA licence M22002086. Tango Financial FSRA 13691.

## Licence

The plugin files are licensed under Apache-2.0 (see `LICENSE` and `NOTICE` at the repository root). The name, the logo and the texts are not licensed.
