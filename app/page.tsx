import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        hello, im efe!
      </h1>
      <p>im a reverse-engineering guy, and i like to share my findings, I write about gorilla tag, cracks, vulnerabilities and those things, hope you like my blog!</p>

      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
