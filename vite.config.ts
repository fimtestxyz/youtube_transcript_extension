import { defineConfig } from 'vite'
import { crx } from '@crxjs/vite-plugin'

const manifest = {
  manifest_version: 3,
  name: 'YouTube Transcript scraper',
  version: '0.1.0',
  description: 'Detects /api/timedtext JSON transcripts and shows a signal on YouTube watch pages.',
  host_permissions: [
    '*://*.youtube.com/*'
  ],
  permissions: [
    'scripting',
    'activeTab'
  ],
  content_scripts: [
    {
      matches: [
        'https://www.youtube.com/*'
      ],
      js: [
        'src/content/index.js'
      ],
      run_at: 'document_idle'
    }
  ],
  web_accessible_resources: [
    {
      matches: [
        'https://www.youtube.com/*'
      ],
      resources: [
        'src/inject/page.js'
      ]
    }
  ],
  action: {
    default_title: 'YouTube Transcript Extension',
    default_popup: 'popup.html'
  }
}

export default defineConfig({
  plugins: [crx({ manifest })]
})
