# @vibecontrols/vibe-plugin-ui-hello

<!-- VIBECONTROLS_OSS_HEADER_START -->

> **License**: MIT — see [LICENSE](./LICENSE).
> **Note**: This plugin is open source. The `@vibecontrols/agent` runtime that loads it is **not** open source — it is a proprietary product of Burdenoff Consultancy Services Pvt. Ltd. See [vibecontrols.com](https://vibecontrols.com) for the agent.

<!-- VIBECONTROLS_OSS_HEADER_END -->

Sample UI plugin used by the VibeControls doctor's Playwright E2E spec.

Contributes to **both** `vibe.detailTab` and `agent.detailTab` from the
same package so the cross-mount-point story is exercised end-to-end.

## Layout

```
src/
  index.ts          # Plugin manifest (VibePluginFactory)
ui-dist/
  index.html        # Iframe content (hand-rolled v1 envelope)
```

The static UI is dependency-free on purpose — when the doctor test
fails, the iframe payload is easy to read.

## Build

```bash
bun install
bun run build      # bundles src/index.ts → dist/index.js
```

The `ui-dist/` directory is shipped as-is alongside `dist/` and served
by the agent at `/ui/vibe-plugin-ui-hello`.

## Install on a running agent

```bash
vibe plugin install @vibecontrols/vibe-plugin-ui-hello
```

Then open `https://vibecontrols.local.burdenoff.com/vibecontrols/vibes/<id>`
with the `vibes.tabs.iframe-host` feature flag enabled — the "Hello"
tab appears in the strip.

<!-- VIBECONTROLS_OSS_FOOTER_START -->

---

## License

Released under the [MIT License](./LICENSE).

Copyright (c) 2026 Burdenoff Consultancy Services Private Limited, Algoshred Technologies Private Limited, and all its sister companies.

Maintainer: **Vignesh T.V** — <https://github.com/tvvignesh>

## About VibeControls

**VibeControls** is the agentic engineering mission control for AI-native teams. Vibe-plugins extend the VibeControls agent with new providers, tools, sessions, tunnels, storage backends, and security stages.

- Website: <https://vibecontrols.com>
- Documentation: <https://docs.vibecontrols.com>
- Plugin SDK: <https://github.com/algoshred/vibecontrols-plugin-sdk>
- All plugins: <https://github.com/algoshred?q=vibe-plugin-&type=all>

## Important: agent is not open source

The `@vibecontrols/agent` runtime that loads and orchestrates these plugins is **closed source** and proprietary to Burdenoff Consultancy Services Pvt. Ltd. Only the plugin contract and the plugins themselves are released under MIT. If you want a fully self-hostable agent, please open an issue or contact the maintainer.

<!-- VIBECONTROLS_OSS_FOOTER_END -->
