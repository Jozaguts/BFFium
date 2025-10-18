// https://nuxt.com/docs/api/configuration/nuxt-config
import { VitePWA } from 'vite-plugin-pwa'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@vite-pwa/nuxt'],
  app: {
    head: {
      title: 'BFFium – Your AI Social Companion',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Meet your social vitamin: the AI BFF that listens, lifts you up, and helps you glow.' },
        { name: 'theme-color', content: '#F3B1E0' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'mask-icon', href: '/mask-icon.svg', color: '#F3B1E0' },
      ],
    },
  },
  pwa: {
    registerType: 'autoUpdate',
    injectRegister: 'auto',
    manifest: {
      name: 'BFFium',
      short_name: 'BFFium',
      description: 'Your AI Social Companion',
      theme_color: '#F3B1E0',
      background_color: '#ffffff',
      display: 'standalone',
      start_url: '/',
      scope: '/',
      icons: [
        {
          src: 'pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable'
        }
      ]
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico,json}'],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
      skipWaiting: true
    },
    devOptions: {
      enabled: true,
      suppressWarnings: true
    },
    client: {
      installPrompt: true,       // habilita el evento beforeinstallprompt
      registerPlugin: true       // permite acceder a $pwa
    },
    // @ts-ignore
    periodicSyncForUpdates: 3600 // cada hora busca actualizaciones
  }
})