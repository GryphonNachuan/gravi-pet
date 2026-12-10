/// <reference types="vite/client" />
import type { GraviApi } from '@shared/types'

declare global {
  interface Window {
    graviApi: GraviApi
  }
}
