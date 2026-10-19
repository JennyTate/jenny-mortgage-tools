# mortgage-tools-by-jenny (stdio bridge)

A local stdio bridge for MCP clients that cannot add a remote server by address. It starts [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) pointed at the hosted Mortgage Tools by Jenny server and passes the conversation through. The address is fixed in the code:

```
https://mcp.jenny.mortgage/mcp
```

The only official endpoint is https://mcp.jenny.mortgage/mcp. This package holds no calculation logic; every result comes from the hosted server.

## Use

Add this to your client's MCP configuration (the key that holds the servers differs by client):

```json
{
  "mcpServers": {
    "mortgage-tools-by-jenny": {
      "command": "npx",
      "args": ["-y", "mortgage-tools-by-jenny"]
    }
  }
}
```

Requires Node.js 18 or later. No sign-in, no account, no API key.

If your client can add a remote MCP server by address, you do not need this package: add `https://mcp.jenny.mortgage/mcp` directly.

## Licence

Apache-2.0 (see `LICENSE` and `NOTICE`). The names "Jenny Tate" and "Mortgage Tools by Jenny", the texts and the images are not licensed.

Publisher: Jenny Tate, Mortgage Agent Level 1, FSRA licence M22002086. Tango Financial FSRA 13691.
