"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main id="main" className="wrap inner-page">
    <div className="error-page">
      <h1>Something went wrong</h1>
      <p>{error.message || "An unexpected error occurred. Please try again."}</p>
      <div className="error-actions">
        <button className="btn" onClick={reset}>Try again</button>
        <a className="text-link" href="/">Go to homepage</a>
      </div>
    </div>
  </main>;
}
