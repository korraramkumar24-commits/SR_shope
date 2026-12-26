const { defineConfig } = require('vite')
const reactModule = require('@vitejs/plugin-react')
const tailwindcssModule = require('@tailwindcss/vite')
const react = reactModule.default || reactModule
const tailwindcss = tailwindcssModule.default || tailwindcssModule

module.exports = defineConfig({ plugins: [react(), tailwindcss()] })
