import Link from 'next/link';
import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';

const prisma = new PrismaClient();

export default async function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const itemId = parseInt(id);
  if (isNaN(itemId)) {
    return notFound();
  }

  const item = await prisma.item.findUnique({
    where: { id: itemId },
  });

  if (!item) {
    return notFound();
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '600px', width: '100%' }}>
        <div className="card-header bg-info bg-gradient text-white p-4 text-center position-relative overflow-hidden">
          <h2 className="fw-bold mb-0 position-relative z-1" style={{ letterSpacing: '1px' }}>
            📦 Detail Barang
          </h2>
          <div className="position-absolute top-0 start-0 w-100 h-100 opacity-25" 
               style={{ backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(255,255,255,0.4) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(255,255,255,0.4) 0%, transparent 20%)' }}>
          </div>
        </div>

        <div className="card-body p-5 bg-white position-relative">
          <h1 className="display-5 fw-bold text-dark text-center mb-5">
            {item.name}
          </h1>

          <div className="row g-4 mb-5 position-relative z-1">
            <div className="col-sm-6">
              <div className="p-3 bg-light rounded-3 h-100 border border-light">
                <small className="text-uppercase text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem' }}>
                  ID Database
                </small>
                <span className="fs-5 fw-bold text-primary">#{item.id}</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="p-3 bg-light rounded-3 h-100 border border-light">
                <small className="text-uppercase text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem' }}>
                  Kategori
                </small>
                <span className="fs-5 fw-bold text-dark">{item.category}</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="p-3 bg-light rounded-3 h-100 border border-light">
                <small className="text-uppercase text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem' }}>
                  Jumlah Stok
                </small>
                <span className="fs-4 fw-bold text-success">{item.quantity}</span>
                <span className="ms-1 text-muted fw-normal">Unit</span>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="p-3 bg-light rounded-3 h-100 border border-light">
                <small className="text-uppercase text-muted fw-bold d-block mb-2" style={{ fontSize: '0.75rem' }}>
                  Tanggal Masuk
                </small>
                <span className="fs-5 fw-bold text-dark">
                  {item.createdAt.toLocaleDateString('id-ID', { 
                    day: 'numeric', month: 'long', year: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="d-grid position-relative z-1">
            <Link href="/" className="btn btn-outline-secondary btn-lg fw-bold rounded-pill">
              ← Kembali ke Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}