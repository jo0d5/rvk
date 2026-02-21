import fs from 'fs'
import path from 'path'

export const metadata = {
    title: 'hamsterman files.',
    description: 'archive of hamsterman files.',
}

export default function Page() {
    const htaDir = path.join(process.cwd(), 'public', 'hta_archive')
    let files: string[] = []

    try {
        if (fs.existsSync(htaDir)) {
            files = fs.readdirSync(htaDir)
        }
    } catch (e) { }

    const htaFiles = files
        .filter(f => /hta[\s-_]*\d+/i.test(f) && !f.includes('/') && !f.includes('\\') && !f.includes('..') && !f.includes('\n') && !f.includes('\r'))
        .sort((a, b) => {
            const numA = parseInt(a.match(/hta[\s-_]*(\d+)/i)?.[1] || '0', 10)
            const numB = parseInt(b.match(/hta[\s-_]*(\d+)/i)?.[1] || '0', 10)
            return numA - numB
        })

    return (
        <section className="max-w-3xl">
            <h1 className="font-semibold text-3xl mb-6 tracking-tight">hamsterman archives (hta).</h1>
            <p className="text-sm text-zinc-600 mb-6">
                all uploaded files related to hamsterman are listed below. this is the full library of hta files.
            </p>

            <div className="prose dark:prose-invert mb-8 text-sm">
                <h2 className="text-lg font-medium">who is hamsterman.</h2>
                <p>
                    hamsterman is an alias behind projects like rexon menu and rexon accounts. the hta collection keeps documents, reports, and community history about him.
                </p>

                <h2 className="text-lg font-medium">what is hta.</h2>
                <p>
                    hta is the hamsterman transcription archive. it is a collection of transcripts, notes, and files for research.
                </p>
            </div>

            <div className="mb-12">
                <h2 className="text-xl font-medium mb-4">files archive.</h2>
                {htaFiles.length === 0 ? (
                    <p className="text-sm text-zinc-500 border rounded p-4 text-center">no hta files have been uploaded yet. please add them to public/hta_archive.</p>
                ) : (
                    <ul className="space-y-2 text-sm text-zinc-800 dark:text-zinc-200">
                        {htaFiles.map(file => {
                            const match = file.match(/hta[\s-_]*(\d+)/i)
                            const num = match ? match[1] : ''
                            const safeFile = encodeURIComponent(file)

                            return (
                                <li key={file} className="flex items-center gap-3 p-3 border rounded hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50 transition-colors">
                                    <span className="font-mono text-xs bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 px-2 py-1 rounded">
                                        hta-{num.padStart(2, '0') || '?'}
                                    </span>
                                    <a href={`/hta_archive/${safeFile}`} target="_blank" rel="noopener noreferrer" className="hover:underline font-medium">
                                        {file}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                )}
            </div>
        </section>
    )
}