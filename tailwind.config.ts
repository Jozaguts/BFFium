/** @type {import('tailwindcss').Config} */
export default <Partial<Config>>{
  content: [
  './components/**/*.{vue,js,ts}',
  './layouts/**/*.{vue,js,ts}',
  './pages/**/*.{vue,js,ts}',
  './composables/**/*.{js,ts}',
  './plugins/**/*.{js,ts}',
  './app.vue',
  ],
  theme: {
  extend: {
  colors: {
  primary: '#7E4EE6',
  info: '#16B1FF',
  background: '#f4f5fa',
  onBackground: '#2E263D',
},
},
},
  plugins: [],
}

