import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="pagehead">
      <p className="addr">0x194</p>
      <h1>page not found.</h1>
      <p className="lede">
        nothing lives at this address. <Link href="/">go back home.</Link>
      </p>
    </section>
  )
}
