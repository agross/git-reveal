import { defineConfig } from 'vite'
import { renderAll, renderDiagram } from './scripts/graphviz.mjs'

export default defineConfig({
  plugins: [{
    // Slidev uses the same horizontal target for playback and overview.
    name: 'remember-topic-row',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('/@slidev/client/logic/grid.ts'))
        return

      const reset = /const row = colDelta\s+\? 0/
      if (!reset.test(code))
        this.error('Slidev grid navigation changed. Recheck the remember-topic-row override.')

      return `import { topicRows } from '/topicRows.ts'\n`
        + code.replace(reset, 'const row = colDelta ? (topicRows.get(col) ?? 0)')
    },
  }, {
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
