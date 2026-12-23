export default function ProductLoading() {
  return <main id="main" className="wrap inner-page">
    <div className="skeleton-page">
      <div className="skeleton skeleton-breadcrumb" />
      <div className="skeleton-product-detail">
        <div className="skeleton skeleton-product-image" />
        <div className="skeleton-product-info">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
          <div className="skeleton skeleton-btn" style={{ marginTop: 16 }} />
        </div>
      </div>
    </div>
  </main>;
}
