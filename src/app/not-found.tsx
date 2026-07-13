import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-shell" tabIndex={-1}>
      <p className="eyebrow">Signal not found · 404</p>
      <h1>This system is outside the observable network.</h1>
      <p>The page may have moved, or the requested locale is not published yet.</p>
      <Link className="action action-primary" href="/en">
        Return to the observatory
      </Link>
    </main>
  );
}
