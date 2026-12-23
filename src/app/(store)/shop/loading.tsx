export default function ShopLoading() {
  return <main id="main" className="wrap inner-page">
    <div className="skeleton-page">
      <div className="skeleton skeleton-breadcrumb" />
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-filters" />
      <div className="skeleton-grid">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-image" />
          <div className="skeleton-card-body">
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-btn" />
          </div>
        </div>)}
      </div>
    </div>
  </main>;
}
