import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';

const API_URL = 'http://localhost:5000/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch products. Is the server running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreateProduct = async (productData) => {
    try {
      await axios.post(API_URL, productData);
      fetchProducts();
      setError('');
    } catch (err) {
      setError('Failed to create product.');
      console.error(err);
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      await axios.put(`${API_URL}/${editingProduct._id}`, productData);
      setEditingProduct(null);
      fetchProducts();
      setError('');
    } catch (err) {
      setError('Failed to update product.');
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
      setError('');
    } catch (err) {
      setError('Failed to delete product.');
      console.error(err);
    }
  };

  const handleSubmit = (productData) => {
    if (editingProduct) {
      handleUpdateProduct(productData);
    } else {
      handleCreateProduct(productData);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Product Catalog</h1>
        <p>Manage your inventory with ease</p>
      </header>

      {error && (
        <div style={{ padding: '1rem', backgroundColor: 'var(--danger)', color: 'white', borderRadius: 'var(--border-radius)', marginBottom: '2rem', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <div className="grid-layout">
        <div>
          <ProductForm 
            onSubmit={handleSubmit} 
            initialData={editingProduct} 
            clearSelection={() => setEditingProduct(null)} 
          />
        </div>
        
        <div>
          <ProductList 
            products={products} 
            loading={loading}
            onEdit={setEditingProduct}
            onDelete={handleDeleteProduct}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
