import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})


// // vite.config.js (CommonJS compatible, dynamically imports ESM-only plugins)
// module.exports = async () => {
//   const { defineConfig } = await import('vite')
//   const react = (await import('@vitejs/plugin-react')).default

//   return defineConfig({
//     plugins: [ react() ]
//   })
// }