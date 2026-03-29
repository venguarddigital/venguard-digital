interface FbqStatic {
  (action: 'init', pixelId: string): void
  (action: 'track', event: string, params?: Record<string, unknown>): void
  (action: 'trackCustom', event: string, params?: Record<string, unknown>): void
}

interface Window {
  fbq: FbqStatic
}
