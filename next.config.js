/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // NOTE: do NOT enable `output: 'export'` here.
  // This app uses a server-side API route (/api/llm) to proxy requests to
  // NVIDIA and to use the server-side API key, which requires a Node server
  // (e.g. Render Web Service running `npm run start`). Static export disables it.
}

module.exports = nextConfig
