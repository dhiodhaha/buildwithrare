# buildwithrare

Landing page for [`buildwithrare.com`](https://buildwithrare.com): a living WebGL2 thermal-aura hero with an additive glow wordmark and light sweep (`/`), plus a local-only After Effects-style `/tuner` stripped from production builds.

Split out of [`rarepaymenthub`](https://github.com/dhiodhaha/rarepaymenthub), which now holds only the payment hub (API, admin console, MCP, `rare-pay` skill).

## Develop

```bash
bun install
bun run dev        # http://localhost:5179
bun run typecheck
bun run build
bun run deploy     # Cloudflare Workers (buildwithrare-web)
```
