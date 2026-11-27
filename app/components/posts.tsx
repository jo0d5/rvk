import Link from 'next/link'
import { getBlogPosts } from 'app/blog/utils'

function stamp(date: string) {
  return date.replace(/-/g, '.')
}

export function BlogPosts() {
  let allBlogs = getBlogPosts().sort((a, b) =>
    new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
  )

  return (
    <ol className="listing">
      {allBlogs.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            <time className="addr" dateTime={post.metadata.publishedAt}>
              {stamp(post.metadata.publishedAt)}
            </time>
            <span className="entry">
              <span className="entry-title">{post.metadata.title}</span>
              {post.metadata.summary && (
                <span className="entry-summary">{post.metadata.summary}</span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
