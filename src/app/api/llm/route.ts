import { NextRequest, NextResponse } from 'next/server'

/**
 * Server-side proxy for OpenAI-compatible providers (e.g. NVIDIA NIM).
 *
 * Why this exists:
 *  - Providers such as `integrate.api.nvidia.com` do not send CORS headers,
 *    so calling them directly from the browser fails with "Failed to fetch".
 *  - The API key can live on the server (env vars) so visitors don't need
 *    to paste their own. A visitor who DOES paste their own key overrides it.
 *
 * Env vars (configure these on Render → Environment):
 *  - NVIDIA_API_KEY   the NVIDIA key (nvapi-...)
 *  - NVIDIA_API_BASE  optional, defaults to https://integrate.api.nvidia.com/v1
 *  - NVIDIA_MODEL     optional, model id used when the server key is used
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const DEFAULT_NVIDIA_BASE = 'https://integrate.api.nvidia.com/v1'

export async function POST(req: NextRequest) {
  let clientApiBaseUrl: string | undefined
  let clientApiKey: string | undefined
  let payload: Record<string, unknown> | undefined

  try {
    const parsed = await req.json()
    clientApiBaseUrl = parsed.apiBaseUrl
    clientApiKey = parsed.apiKey
    payload = parsed.payload
  } catch {
    return NextResponse.json(
      { error: { message: 'Invalid JSON body sent to proxy.' } },
      { status: 400 },
    )
  }

  // If the visitor supplied their own key, use it. Otherwise fall back to the
  // server's env-configured key (shared key mode).
  const usingServerKey = !clientApiKey
  const apiKey = clientApiKey || process.env.NVIDIA_API_KEY
  const apiBaseUrl = usingServerKey
    ? (process.env.NVIDIA_API_BASE || DEFAULT_NVIDIA_BASE)
    : (clientApiBaseUrl || DEFAULT_NVIDIA_BASE)

  if (!apiKey) {
    return NextResponse.json(
      {
        error: {
          message:
            'No API key available. Set NVIDIA_API_KEY on the server, or add your own key in Settings → API Key.',
        },
      },
      { status: 400 },
    )
  }

  if (!payload || typeof payload !== 'object') {
    return NextResponse.json(
      { error: { message: 'Missing request payload.' } },
      { status: 400 },
    )
  }

  // When using the server key, force the server-configured model (the client's
  // default model id won't match the NVIDIA catalog).
  if (usingServerKey && process.env.NVIDIA_MODEL) {
    payload.model = process.env.NVIDIA_MODEL
  }

  const endpoint = `${String(apiBaseUrl).replace(/\/$/, '')}/chat/completions`

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const text = await upstream.text()
    return new NextResponse(text, {
      status: upstream.status,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upstream request failed'
    return NextResponse.json(
      { error: { message: `Could not reach the AI provider at ${endpoint}. ${message}` } },
      { status: 502 },
    )
  }
}
