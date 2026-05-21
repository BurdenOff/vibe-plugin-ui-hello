/**
 * @vibecontrols/vibe-plugin-ui-hello
 *
 * Sample agent-side UI plugin used by the Playwright E2E spec to
 * verify the iframe-mount system end-to-end. Contributes to BOTH
 * `vibe.detailTab` and `agent.detailTab` from the same package so the
 * cross-mount-point story is real, not theoretical.
 *
 * Static UI lives in `ui-dist/` and is served by the agent at
 * `/ui/vibe-plugin-ui-hello`. The HTML hand-rolls the v1 postMessage
 * envelope handshake — we keep it dependency-free so the iframe
 * bundle is small and the file is easy to read in a test failure.
 */

import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import type { VibePlugin, VibePluginFactory } from "@vibecontrols/plugin-sdk";

const PLUGIN_NAME = "vibe-plugin-ui-hello";

function uiStaticDir(): string {
  // After build, dist/index.js sits next to ui-dist/, so resolve relative
  // to the running module path.
  const here = dirname(fileURLToPath(import.meta.url));
  return resolve(here, "..", "ui-dist");
}

/**
 * Local extension of the SDK contract — `hasUI`, `ui.staticDir`,
 * `ui.contributions`, `ui.capabilities` are agent-host extensions the
 * plugin loader reads but the SDK doesn't model on the public contract.
 * Mirrors the pattern used by `vibe-plugin-tool-graphiql`.
 */
interface PluginCapabilitiesV1 {
  restPaths: string[];
  wsTopics: string[];
  rpcMethods: string[];
}

interface PluginContributionV1 {
  mountPoint: string;
  id: string;
  title: string;
  icon?: string;
  order?: number;
  runtimes: Array<"iframe" | "in-process">;
  capabilities: PluginCapabilitiesV1;
}

type UiHelloVibePlugin = VibePlugin & {
  hasUI?: boolean;
  publicPaths?: string[];
  ui?: {
    staticDir: string;
    title: string;
    icon?: string;
    capabilities?: PluginCapabilitiesV1;
    contributions?: PluginContributionV1[];
  };
};

const factory: VibePluginFactory = () => {
  const plugin: UiHelloVibePlugin = {
    name: PLUGIN_NAME,
    version: "2026.521.1",
    description:
      "Sample UI plugin contributing to vibe.detailTab + agent.detailTab. Used by the Playwright E2E spec.",
    tags: ["frontend", "integration"],
    ui: {
      title: "Hello (sample)",
      icon: "Sparkles",
      staticDir: uiStaticDir(),
      capabilities: {
        restPaths: [`/ui/${PLUGIN_NAME}`],
        wsTopics: [],
        rpcMethods: [],
      },
      contributions: [
        {
          mountPoint: "vibe.detailTab",
          id: "plugin:hello",
          title: "Hello",
          icon: "Sparkles",
          order: 500,
          runtimes: ["iframe", "in-process"],
          capabilities: {
            restPaths: [`/ui/${PLUGIN_NAME}`],
            wsTopics: [],
            rpcMethods: [],
          },
        },
        {
          mountPoint: "agent.detailTab",
          id: "plugin:hello-agent",
          title: "Hello",
          icon: "Sparkles",
          order: 500,
          runtimes: ["iframe", "in-process"],
          capabilities: {
            restPaths: [`/ui/${PLUGIN_NAME}`],
            wsTopics: [],
            rpcMethods: [],
          },
        },
      ],
    },
    // Capability declaration. Honoured by `plugin-capabilities.ts` —
    // UI-only plugin so we leave every capability at "none/false".
    capabilities: {
      storage: "none",
      secrets: "none",
      gateway: false,
      broadcast: false,
      subprocess: false,
      audit: false,
      telemetry: false,
      singletonOnly: false,
      requiresIsolation: false,
    },
  };
  return plugin;
};

export default factory;
