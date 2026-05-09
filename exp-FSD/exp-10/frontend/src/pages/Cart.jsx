import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, getCartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2>Please login to view your cart</h2>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem' }}>Login</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>
      
      <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div className="cart-items">
          {cart.map(item => (
            item.product && (
              <div key={item.product._id} className="cart-item">
                <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.product.name}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Qty: {item.quantity}</p>
                  <div className="cart-item-price">${(item.product.price * item.quantity).toFixed(2)}</div>
                </div>
                <div className="cart-item-actions">
                  <button 
                    className="btn btn-danger"
                    onClick={() => removeFromCart(item.product._id)}
                    style={{ padding: '0.5rem' }}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            )
          ))}
        </div>
        
        <div className="card" style={{ height: 'fit-content', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Order Summary</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span style={{ color: 'var(--primary-color)' }}>${getCartTotal().toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }}>
            Proceed to Checkout <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
