/**
 * Public, build-time configuration flags.
 *
 * NEXT_PUBLIC_HAS_SERVER_KEY: set to "true" on the host (e.g. Render) when a
 * server-side NVIDIA key is configured. When true, visitors can start chatting
 * without pasting their own API key — the /api/llm proxy uses the server key.
 */
export const HAS_SERVER_KEY =
  process.env.NEXT_PUBLIC_HAS_SERVER_KEY === 'true'
