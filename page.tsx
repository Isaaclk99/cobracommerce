import Link from 'next/link';

export default function Home() {
  return (
    <main className="container">
      <h1>E‑Commerce Starter</h1>
      <p>Welcome! Browse products and checkout.</p>
      <p><Link href="/products">View Products</Link></p>
    </main>
  );
}
