# @vibecontrols/vibe-plugin-ui-hello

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

## About VibeControls

**VibeControls** is the agentic engineering mission control for AI-native teams. Vibe-plugins extend the VibeControls agent with new providers, tools, sessions, tunnels, storage backends, and security stages.

- Website: <https://vibecontrols.com>
- Documentation: <https://docs.vibecontrols.com>
- Plugin SDK: <https://github.com/algoshred/vibecontrols-plugin-sdk>
- All plugins: <https://github.com/algoshred?q=vibe-plugin-&type=all>

## License

Released under the [MIT License](./LICENSE).

Copyright (c) 2026 Burdenoff Consultancy Services Private Limited, Algoshred Technologies Private Limited, and all its sister companies.

Maintainer: **Vignesh T.V** — <https://github.com/tvvignesh>

**Note**: this plugin is open source under MIT. The `@vibecontrols/agent` runtime that loads and orchestrates plugins is **closed source** and proprietary to Burdenoff Consultancy Services Pvt. Ltd. If you want a fully self-hostable agent, please open an issue or contact the maintainer.

<!-- VIBECONTROLS_OSS_FOOTER_END -->
