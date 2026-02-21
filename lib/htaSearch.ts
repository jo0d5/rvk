import fs from 'fs'
import path from 'path'

export type HTAItem = {
    id: string
    title: string
    body: string
    path?: string
}

export type SearchResult = {
    id: string
    title: string
    excerpt: string
    path?: string
    score: number
}

function normalize(text: string) {
    return text
        .toLowerCase()
        .replace(/[\W_]+/g, ' ')
        .trim()

}

function tokenize(text: string) {
    return normalize(text).split(/\s+/).filter(Boolean)
}

export function buildIndex(items: HTAItem[]) {
    const index = new Map<string, Map<string, number>>() // term -> (id -> freq)

    for (const item of items) {
        const terms = tokenize(item.title + ' ' + item.body)
        const freqs = new Map<string, number>()
        for (const t of terms) freqs.set(t, (freqs.get(t) || 0) + 1)
        for (const [t, f] of freqs.entries()) {
            if (!index.has(t)) index.set(t, new Map())
            index.get(t)!.set(item.id, (index.get(t)!.get(item.id) || 0) + f)
        }
    }

    return { index, items: new Map(items.map((i) => [i.id, i])) }
}

export function searchIndex(
    built: ReturnType<typeof buildIndex>,
    query: string,
    limit = 30
) : SearchResult[] {
    const terms = tokenize(query)
    const scores = new Map<string, number>()

    for (const term of terms) {
        const posting = built.index.get(term)
        if (!posting) continue
        for (const [id, freq] of posting.entries()) {
            scores.set(id, (scores.get(id) || 0) + freq)
        }
    }

    const results: SearchResult[] = []
    for (const [id, score] of scores.entries()) {
        const item = built.items.get(id)!
        const excerpt = makeExcerpt(item.body, terms)
        results.push({ id, title: item.title, excerpt, path: item.path, score })
    }

    results.sort((a, b) => b.score - a.score)
    return results.slice(0, limit)
}

function makeExcerpt(body: string, terms: string[], maxLen = 220) {
    const lc = body.toLowerCase()
    for (const t of terms) {
        const i = lc.indexOf(t)
        if (i >= 0) {
            const start = Math.max(0, i - 60)
            const excerpt = body.slice(start, Math.min(body.length, i + 160)).replace(/\n+/g, ' ')
            return (start > 0 ? '…' : '') + excerpt + (i + 160 < body.length ? '…' : '')
        }
    }
    const short = body.replace(/\n+/g, ' ').slice(0, maxLen)
    return short + (body.length > maxLen ? '…' : '')
}

async function readFileSafe(filePath: string) {
    try {
        return await fs.promises.readFile(filePath, 'utf8')
    } catch (e) {
        return ''
    }
}

async function discoverFiles() {
    const root = process.cwd()
    const candidates = [
        path.join(root, 'app', 'hamsterman'),
        path.join(root, 'app', 'blog', 'posts'),
        path.join(root, 'armdot'),
        path.join(root, 'app', 'blog'),
    ]

    const files: string[] = []

    for (const dir of candidates) {
        try {
            const stat = await fs.promises.stat(dir)
            if (!stat.isDirectory()) continue
        } catch (e) {
            continue
        }

        const entries = await fs.promises.readdir(dir)
        for (const e of entries) {
            const p = path.join(dir, e)
            const s = await fs.promises.stat(p)
            if (s.isDirectory()) continue
            if (e.endsWith('.md') || e.endsWith('.mdx') || e.endsWith('.txt') || e.endsWith('.tsx') || e.endsWith('.ts')) {
                files.push(p)
            }
        }
    }

    return files
}

export async function searchFiles(query: string, limit = 40) {
    const files = await discoverFiles()
    const items: HTAItem[] = []

    for (const f of files) {
        const content = await readFileSafe(f)
        const title = extractTitle(content) || path.basename(f)
        items.push({ id: f, title, body: content, path: path.relative(process.cwd(), f) })
    }

    const built = buildIndex(items)
    const results = searchIndex(built, query, limit)
    return results
}

function extractTitle(content: string) {
    const m = content.match(/^#\s+(.+)$/m)
    if (m) return m[1].trim()
    const firstLine = content.split(/\r?\n/).find(Boolean)
    return firstLine?.slice(0, 80).trim()
}
