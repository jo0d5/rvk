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
        <section className="pagehead">
            <h1>hamsterman archives (hta).</h1>
            <p className="lede">
                all uploaded files related to hamsterman are listed below. this is the full library of hta files.
            </p>

            <div className="facts">
                <div>
                    <h2>who is hamsterman.</h2>
                    <p>
                        hamsterman is an alias behind projects like rexon menu and rexon accounts. the hta collection keeps documents, reports, and community history about him.
                    </p>
                </div>
                <div>
                    <h2>what is hta.</h2>
                    <p>
                        hta is the hamsterman transcription archive. it is a collection of transcripts, notes, and files for research.
                    </p>
                </div>
            </div>

            <div className="block">
                <div className="block-head">
                    <h2>files archive.</h2>
                    <span className="addr">{htaFiles.length} files</span>
                </div>
                {htaFiles.length === 0 ? (
                    <p className="empty">no hta files have been uploaded yet. please add them to public/hta_archive.</p>
                ) : (
                    <ol className="listing files">
                        {htaFiles.map(file => {
                            const match = file.match(/hta[\s-_]*(\d+)/i)
                            const num = match ? match[1] : ''
                            const safeFile = encodeURIComponent(file)

                            return (
                                <li key={file}>
                                    <a href={`/hta_archive/${safeFile}`} target="_blank" rel="noopener noreferrer">
                                        <span className="addr">hta-{num.padStart(2, '0') || '?'}</span>
                                        <span className="entry">
                                            <span className="entry-title">{file}</span>
                                        </span>
                                    </a>
                                </li>
                            )
                        })}
                    </ol>
                )}
            </div>
        </section>
    )
}
