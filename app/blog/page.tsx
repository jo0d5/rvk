import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'rvk blog',
  description: 'read my blog plz hehe.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">rvk blog.</h1>
      <BlogPosts />
    </section>
  )
}
