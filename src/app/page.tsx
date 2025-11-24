'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Item {
  id: number;
  name: string;
  category: string;
  quantity: number;
}

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState({ name: '', category: '', quantity: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/items');
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ name: '', category: '', quantity: '' });
    fetchItems();
    setIsLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Yakin ingin menghapus barang ini?')) {
      await fetch(`/api/items/${id}`, { method: 'DELETE' });
      fetchItems();
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      <div className="bg-primary bg-gradient text-white py-5 shadow-sm mb-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">📦 Inventory Gudang</h1>
          <div className="d-inline-flex gap-3 align-items-center bg-white bg-opacity-25 px-4 py-2 rounded-pill">
            <span className="fw-light">Christhio Hermawan</span>
            <span className="vr opacity-100"></span>
            <span className="fw-bold">535240050</span>
          </div>
          <p className="mt-3 opacity-75">Sistem Manajemen Stok & Database</p>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden sticky-top" style={{ top: '20px', zIndex: 1 }}>
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold text-primary mb-0">✨ Tambah Barang</h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-bold">NAMA BARANG</label>
                    <input 
                      type="text" 
                      className="form-control form-control-lg bg-light border-0" 
                      placeholder="Misal: Lenovo LOQ"
                      required 
                      value={form.name} 
                      onChange={e => setForm({...form, name: e.target.value})} 
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-bold">KATEGORI</label>
                    <select 
                      className="form-select form-select-lg bg-light border-0" 
                      required
                      value={form.category} 
                      onChange={e => setForm({...form, category: e.target.value})}
                    >
                      <option value="">Pilih Jenis Laptop...</option>
                      <option value="Laptop Gaming">Laptop Gaming</option>
                      <option value="Laptop Office">Laptop Office</option>
                      <option value="Ultrabook">Ultrabook</option>
                      <option value="Macbook">Macbook</option>
                      <option value="Aksesoris">Aksesoris</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-secondary small fw-bold">JUMLAH STOK</label>
                    <input 
                      type="number" 
                      className="form-control form-control-lg bg-light border-0" 
                      placeholder="0"
                      required 
                      value={form.quantity} 
                      onChange={e => setForm({...form, quantity: e.target.value})} 
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm fw-bold"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Menyimpan...' : '+ Simpan Data'}
                  </button>
                </form>

                <hr className="my-4 text-muted opacity-25" />
                
                <Link href="/explore" className="btn btn-outline-dark w-100 rounded-3 border-2 fw-bold">
                  🌐 Cek Harga Pasar (API)
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold text-dark m-0">Daftar Stok Saat Ini</h4>
              <span className="badge bg-primary rounded-pill px-3">{items.length} Items</span>
            </div>

            <div className="row g-3">
              {items.length === 0 && (
                <div className="col-12">
                  <div className="alert alert-light text-center py-5 border-0 shadow-sm rounded-4">
                    <p className="fs-1 m-0">📭</p>
                    <p className="text-muted fw-bold mt-2">Belum ada barang di gudang.</p>
                  </div>
                </div>
              )}
              
              {items.map(item => (
                <div key={item.id} className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm rounded-4 position-relative overflow-hidden hover-card">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between mb-3">
                        <span className={`badge rounded-pill px-3 py-2 ${
                          item.category === 'Laptop Gaming' ? 'bg-danger bg-opacity-10 text-danger' : 
                          item.category === 'Laptop Office' ? 'bg-primary bg-opacity-10 text-primary' : 
                          item.category === 'Macbook' ? 'bg-dark text-white' :
                          item.category === 'Ultrabook' ? 'bg-info bg-opacity-10 text-info' :
                          'bg-secondary bg-opacity-10 text-secondary'
                        }`}>
                          {item.category}
                        </span>
                        
                        <small className="text-muted">ID: #{item.id}</small>
                      </div>
                      
                      <h5 className="card-title fw-bold text-dark mb-1">{item.name}</h5>
                      <h2 className="display-6 fw-bold text-primary mb-3">
                        {item.quantity} <span className="fs-6 text-muted fw-normal">Unit</span>
                      </h2>

                      <div className="d-flex gap-2">
                        <Link href={`/${item.id}`} className="btn btn-light flex-grow-1 text-primary fw-bold">
                          Detail
                        </Link>
                        <button 
                          onClick={() => handleDelete(item.id)} 
                          className="btn btn-light text-danger px-3"
                          title="Hapus"
                        >
                          🗑
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .hover-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  );
}