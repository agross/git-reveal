import { instance } from '@viz-js/viz'
import { existsSync, globSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const images = resolve(import.meta.dirname, '../public/images')

function restoreTableBaselines(node) {
  // Graphviz 14.1.3 lowered simple table text by 0.1 em. In these diagrams,
  // mixed-format rows have several text runs sharing the same baseline.
  const run = /<text text-anchor="start" [^>]*y="([^"]+)" font-family="Courier,monospace"[^>]*font-size="([^"]+)"/g
  return node.replace(run, (tag, y, size) => {
    const baseline = ` y="${y}"`
    if (node.indexOf(baseline) !== node.lastIndexOf(baseline))
      return tag

    const original = Number((Number(y) - Number(size) / 10).toFixed(2))
    return tag.replace(baseline, ` y="${original}"`)
  })
}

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
  const result = viz.renderFormats(readFileSync(source, 'utf8'), ['svg', 'json'])
  if (result.status !== 'success')
    throw new Error(`${name}: ${result.errors.map(error => error.message).join('\n')}`)

  // Graphviz 13+ rounds the SVG viewBox to whole points. The background
  // polygon retains the fractional bounds, even when the JSON bb loses precision.
  const { svg: rendered, json } = result.output
  const background = JSON.parse(json)._draw_.find(op => op.op === 'P')
  const [width, height] = background.points[2]
  // Graphviz adds four points of padding on each side.
  const viewBox = `0.00 0.00 ${(width + 8).toFixed(2)} ${(height + 8).toFixed(2)}`

  // Table labels use Graphviz's built-in Courier metrics for column alignment.
  // Keep the same monospace font stack as the other diagrams in the browser.
  const svg = rendered
    .replace(/viewBox="[^"]+"/, `viewBox="${viewBox}"`)
    .replaceAll(' xml:space="preserve"', '')
    .replace(/<g [^>]+class="node">[\s\S]*?<\/g>/g, restoreTableBaselines)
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
