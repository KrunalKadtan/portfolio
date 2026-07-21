import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Change this to '/' if you host at username.github.io (root repo).
  // Keep it as '/<repo-name>/' if hosting as a project page (default GitHub Pages setup).
  base: '/portfolio/',
})
