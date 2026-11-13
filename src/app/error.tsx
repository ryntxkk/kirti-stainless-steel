"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="container page-content">
      <div className="page-heading">
        <p className="eyebrow">PLEASE TRY AGAIN</p>
        <h1>Something didn’t load.</h1>
        <p>We couldn’t load this page. Please try again in a moment.</p>
        <button className="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
