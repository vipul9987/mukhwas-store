import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="wrap inner-page">
    <header className="page-heading"><h1>Page not found</h1><p>The page may have moved or the address may have changed.</p></header>
    <Link href="/shop/" className="btn">Browse the shop</Link>
  </main>;
}
