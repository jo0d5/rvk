import Link from 'next/link'
import { BlogPosts } from 'app/components/posts'
import { github, projects, stack } from 'app/data'

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function Page() {
  return (
    <>
      <section className="hero">
        <h1>
          hello, im efe<span className="accent">!</span>
        </h1>
        <p className="lede">
          im a reverse-engineering guy. i take apart games and discord bots and
          write about what i find, and i build roblox systems, discord bots, apis
          and tools for people. i spent two years in an extracurricular
          programming course and kept going from there.
        </p>
        <div className="cta">
          <a className="btn" href={github} {...external}>
            see my github
          </a>
          <Link className="btn ghost" href="/blog">
            read the blog
          </Link>
        </div>
      </section>

      <section className="block" id="work">
        <div className="block-head">
          <h2>work</h2>
          <span className="count">{projects.length} projects</span>
        </div>
        <ul className="projects">
          {projects.map((p) => (
            <li key={p.name} className="project">
              <div className="project-top">
                <h3>{p.name}</h3>
                <span className="lang">{p.lang}</span>
              </div>
              <p>{p.text}</p>
              <p className="project-links">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    {...(l.href.startsWith('http') ? external : {})}
                  >
                    {l.label} →
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" id="stack">
        <div className="block-head">
          <h2>stack</h2>
        </div>
        <dl className="stack">
          {stack.map((s) => (
            <div key={s.area}>
              <dt>{s.area}</dt>
              <dd>{s.tools}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>writing</h2>
          <Link href="/blog">all posts →</Link>
        </div>
        <BlogPosts />
      </section>

      <section className="block">
        <div className="block-head">
          <h2>archive</h2>
        </div>
        <ol className="listing">
          <li>
            <Link href="/hamsterman">
              <span className="addr">hta</span>
              <span className="entry">
                <span className="entry-title">hamsterman transcription archive</span>
                <span className="entry-summary">
                  transcripts, notes and files about the person behind rexon menu.
                </span>
              </span>
            </Link>
          </li>
        </ol>
      </section>

      <section className="block" id="contact">
        <div className="block-head">
          <h2>contact</h2>
        </div>
        <p className="contact">
          want something built or looked at? reach me through{' '}
          <a href={github} {...external}>
            github
          </a>
          .
        </p>
      </section>
    </>
  )
}
