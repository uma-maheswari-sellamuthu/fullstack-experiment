export default function ProductCard({ product, onEdit, onDelete }) {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      onDelete(product._id);
    }
  };

  return (
    <div className="product-card card">
      <img
        src={product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={product.name}
        className="product-image"
        onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Error'; }}
      />
      
      <div className="product-category">{product.category}</div>
      <div className="product-title">{product.name}</div>
      <div className="product-description">{product.description}</div>
      
      <div className="product-price">
        ${product.price.toFixed(2)}
      </div>
      
      <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Stock: {product.stock} units
      </div>

      <div className="product-actions">
        <button className="btn btn-secondary btn-sm" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
