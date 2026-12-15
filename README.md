# Handoff Atlas

A fictional service transition review desk for delivery and operations teams. The page computes a readiness recommendation from the sample evidence. The browser assistant delegates to an evidence reviewer and cites control IDs, owner roles, and gaps. A human owns the cutover decision.

The [published manifest](agent-manifest.json) points to [the portable network](handoff-atlas.network.json). The official challenge's public network can answer publishing questions after browser consent. The assistant sends chat and delegated model context to the visitor's chosen LLM provider. Use fictional data only.

## Run locally

Serve this folder over HTTP, for example with the upstream reference server:

```sh
node /path/to/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8796
```

Open http://localhost:8796 and configure your LLM in AI model settings. To check the design in hosted Neuro SAN, use `handoff-atlas-studio.hocon` as the local-agent prototype. The published web network adds the consent-gated peer URL.

## Rebuild

After changing the sample evidence or design, run `node build.mjs`, then run the upstream `build_network.mjs handoff-atlas.hocon --manifest agent-manifest.json` to regenerate the resolved JSON and discovery files. The vendored browser runtime retains its upstream license and attribution.

Try: “What blocks the Payroll Gateway handoff, and who should fix it?” Expected result: hold for HA-02 and HA-03, with release engineering and business operations as the respective owners.
