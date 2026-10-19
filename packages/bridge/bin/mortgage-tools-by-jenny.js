#!/usr/bin/env node
// Local stdio bridge to the hosted Mortgage Tools by Jenny MCP server.
// It starts mcp-remote pointed at the official address and passes stdio through.
// It holds no calculation logic: every tool call is answered by the hosted server.
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';

const OFFICIAL_URL = 'https://mcp.jenny.mortgage/mcp';

// For local testing only: JENNY_MCP_TEST_URL may point at a server on this computer
// (127.0.0.1, localhost or [::1]). Any other address is refused, so the bridge can only
// ever reach the official endpoint or a local test instance.
function targetUrl() {
  const raw = process.env.JENNY_MCP_TEST_URL;
  if (!raw) return {url: OFFICIAL_URL, loopback: false};
  let u;
  try { u = new URL(raw); } catch { u = null; }
  const loopback = u && ['127.0.0.1', 'localhost', '[::1]'].includes(u.hostname) && ['http:', 'https:'].includes(u.protocol);
  if (!loopback) {
    process.stderr.write('JENNY_MCP_TEST_URL must point at 127.0.0.1, localhost or [::1]. The only official endpoint is ' + OFFICIAL_URL + '\n');
    process.exit(2);
  }
  return {url: u.href, loopback: true};
}

const {url, loopback} = targetUrl();
const require = createRequire(import.meta.url);
const proxy = require.resolve('mcp-remote/dist/proxy.js');
const args = [proxy, url, '--transport', 'http-only'];
if (loopback && url.startsWith('http:')) args.push('--allow-http');

const child = spawn(process.execPath, args, {stdio: 'inherit'});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('exit', (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
