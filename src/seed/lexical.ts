/**
 * Tiny builder for Lexical rich-text JSON, used only by the seed scripts.
 * Inline markup inside a block: **bold** and [label](/url).
 */
/** ['ol', items, 6] continues numbering at 6 (the item's `value` is rendered on the <li>). */
type Block = ['h2' | 'h3' | 'p', string] | ['ul' | 'ol', string[]] | ['ol', string[], number]

const base = { version: 1, direction: 'ltr', format: '', indent: 0 }
const text = (t: string, format = 0) => ({ type: 'text', version: 1, text: t, detail: 0, format, mode: 'normal', style: '' })

function inline(t: string) {
  const out: unknown[] = []
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  for (let m = re.exec(t); m; m = re.exec(t)) {
    if (m.index > last) out.push(text(t.slice(last, m.index)))
    if (m[1] !== undefined) out.push(text(m[1], 1)) // 1 = bold
    else out.push({ type: 'link', ...base, version: 3, fields: { url: m[3], newTab: false, linkType: 'custom' }, children: [text(m[2])] })
    last = re.lastIndex
  }
  if (last < t.length) out.push(text(t.slice(last)))
  return out
}

export const lexical = (blocks: Block[]) => ({
  root: {
    type: 'root', ...base,
    children: blocks.map((b) => {
      if (b[0] === 'ul' || b[0] === 'ol') {
        const start = (b.length === 3 ? b[2] : 1) as number
        return {
          type: 'list', listType: b[0] === 'ul' ? 'bullet' : 'number', start, tag: b[0], ...base,
          children: (b[1] as string[]).map((item, i) => ({ type: 'listitem', value: start + i, ...base, children: inline(item) })),
        }
      }
      if (b[0] === 'p') return { type: 'paragraph', textFormat: 0, ...base, children: inline(b[1] as string) }
      return { type: 'heading', tag: b[0], ...base, children: inline(b[1] as string) }
    }),
  },
})
export type { Block }
