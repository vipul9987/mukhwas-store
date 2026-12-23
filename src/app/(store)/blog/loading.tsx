export default function BlogLoading() {
  return <main id="main" className="wrap inner-page">
    <div className="skeleton-page">
      <div className="skeleton skeleton-breadcrumb" />
      <div className="skeleton skeleton-title" />
      <div className="blog-grid">
        {Array.from({ length: 3 }, (_, i) => <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-image" style={{ aspectRatio: "3/2" }} />
          <div className="skeleton-card-body">
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
          </div>
        </div>)}
      </div>
    </div>
  </main>;
}
