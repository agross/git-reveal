import { defineConfig } from 'vite'
import { renderAll, renderDiagram } from './scripts/graphviz.mjs'

export default defineConfig({
  plugins: [{
    name: 'git-graphviz',
    buildStart: renderAll,
    configureServer(server) {
      server.watcher.on('all', async (event, file) => {
        if (!file.endsWith('.gv'))
          return

        try {
          await renderDiagram(file, event === 'unlink')
          server.ws.send({ type: 'full-reload' })
        }
        catch (error) {
          server.config.logger.error(String(error))
        }
      })
    },
  }],
})
