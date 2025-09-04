import React from 'react'

export default function Settings(){
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Settings & Disclaimer</h2>
      <div className="p-4 bg-slate-800 rounded">
        <p className="text-slate-300">
          Resona streams audio using public services (YouTube and optionally JioSaavn through a user-configured proxy).
          You must supply your own API keys and comply with the terms of service of those providers.
        </p>
        <p className="mt-3 text-slate-400 text-sm">
          Environment variables:
          <ul className="list-disc ml-5">
            <li><code>VITE_YT_API_KEY</code></li>
            <li><code>VITE_LASTFM_API_KEY</code></li>
            <li><code>VITE_SAAVN_PROXY</code> (optional)</li>
          </ul>
        </p>
      </div>
    </div>
  )
}
