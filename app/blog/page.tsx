import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'rvk blog',
  description: 'read my blog plz hehe.',
}

export default function Page() {
  return (
    <section className="pagehead">
      <h1>rvk blog.</h1>
      <p className="lede">everything i&apos;ve written, newest first.</p>
      <BlogPosts />
    </section>
  )
}
