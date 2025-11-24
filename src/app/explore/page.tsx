import Link from 'next/link';

async function getExternalData() {
  const res = await fetch('https://dummyjson.com/products/category/laptops');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function ExplorePage() {
  const data = await getExternalData();

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h1 className="fw-bold text-dark display-6">🌐 Referensi Harga Pasar</h1>
            <p className="text-muted m-0">
              Data harga <strong>Elektronik (Laptop)</strong> terbaru dari Global API.
            </p>
          </div>
          <Link href="/" className="btn btn-primary rounded-pill px-4 fw-bold">
            ← Kembali ke App
          </Link>
        </div>

        <div className="row g-4">
          {data.products.map((product: any) => (
            <div key={product.id} className="col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-card">
                <div className="bg-white p-4 d-flex align-items-center justify-content-center" style={{height: '220px'}}>
                  <img 
                    src={product.thumbnail} 
                    className="img-fluid" 
                    alt={product.title} 
                    style={{ maxHeight: '100%', objectFit: 'contain' }}
                  />
                </div>
                
                <div className="card-body p-4 bg-white">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                      {product.brand}
                    </span>
                    <span className="fw-bold text-success fs-5">
                      ${product.price}
                    </span>
                  </div>
                  
                  <h5 className="card-title fw-bold text-dark mb-2 text-truncate">
                    {product.title}
                  </h5>
                  <p className="card-text text-muted small mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.description}
                  </p>
                  
                  <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-auto">
                    <small className="text-warning fw-bold">★ {product.rating}</small>
                    <small className="text-muted">Stok: {product.stock}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hover-card { transition: transform 0.2s; }
        .hover-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important; }
      `}</style>
    </div>
  );
}