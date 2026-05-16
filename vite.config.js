import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/app-espacial/', // <-- OJO: Pon el nombre exacto de tu repositorio entre diagonales
})