export {}

declare global {
  interface Window {
    desktop?: {
      getVersion(): Promise<string>
      window: {
        minimize(): void
        toggleMaximize(): void
        close(): void
      }
    }
  }
}
