import { instance } from '@viz-js/viz'
import { existsSync, globSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const images = resolve(import.meta.dirname, '../public/images')

export async function renderDiagram(source, removed = false) {
  const name = relative(images, source)
  if (name.startsWith('..') || !name.endsWith('.gv'))
    return

  const target = source.replace(/\.gv$/, '.svg')
  if (removed) {
    rmSync(target, { force: true })
    return
  }

  // Isolate layouts. Reusing an instance across neato diagrams can crash Graphviz.
  const viz = await instance()
  // Table labels use Graphviz's built-in Courier metrics for column alignment.
  // Keep the same monospace font stack as the other diagrams in the browser.
  const svg = viz.renderString(readFileSync(source, 'utf8'), { format: 'svg' })
    .replaceAll('font-family="Courier,monospace"', 'font-family="Menlo, Monaco, Consolas, Lucida Console, Courier New, monospace"')
  if (!existsSync(target) || svg !== readFileSync(target, 'utf8'))
    writeFileSync(target, svg)
}

export async function renderAll() {
  for (const name of globSync('**/*.gv', { cwd: images }))
    await renderDiagram(join(images, name))
}

if (import.meta.main)
  await renderAll()
