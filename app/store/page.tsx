'use client';

import { useState, useEffect } from 'react';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function FakeStorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch products:', err);
        setLoading(false);
      });
  }, []);

  // Filter products where title contains the search substring (case-insensitive)
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>Loading products...</main>;
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Fake Store Product Catalog</h1>
      <p style={{ marginBottom: '1.5rem', color: '#555' }}>
        Search products dynamically from the Fake Store API.
      </p>

      {/* Search Bar Component */}
      <div style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Filter products by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            fontSize: '1rem',
            border: '1px solid #ccc',
            borderRadius: '6px'
          }}
        />
      </div>

      {/* Products Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #e5e7eb', textAlign: 'left' }}>
            <th style={{ padding: '0.75rem', width: '100px' }}>Image</th>
            <th style={{ padding: '0.75rem' }}>Title</th>
            <th style={{ padding: '0.75rem', width: '120px' }}>Price</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <tr key={product.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.75rem' }}>
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                  />
                </td>
                <td style={{ padding: '0.75rem', fontWeight: '500' }}>{product.title}</td>
                <td style={{ padding: '0.75rem', color: '#16a34a', fontWeight: 'bold' }}>
                  ${product.price.toFixed(2)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                No products found matching "{searchQuery}"
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}