import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [shipping, setShipping] = useState({
    fullName: user ? user.name : '',
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });

  const [payment, setPayment] = useState({
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleShippingChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const items = cart.map(item => ({
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      }));

      const res = await axios.post('http://localhost:5000/api/orders', {
        items,
        totalAmount: getCartTotal(),
        shippingAddress: shipping
      });

      clearCart();
      navigate('/order-success', { state: { orderId: res.data._id } });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Shipping Information</h2>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="fullName" className="form-input" value={shipping.fullName} onChange={handleShippingChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input type="text" name="address" className="form-input" value={shipping.address} onChange={handleShippingChange} required />
            </div>
            <div className="grid grid-cols-2" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
              <div className="form-group">
                <label className="form-label">City</label>
                <input type="text" name="city" className="form-input" value={shipping.city} onChange={handleShippingChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Postal Code</label>
                <input type="text" name="postalCode" className="form-input" value={shipping.postalCode} onChange={handleShippingChange} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Country</label>
              <input type="text" name="country" className="form-input" value={shipping.country} onChange={handleShippingChange} required />
            </div>
          </div>

          <div className="card" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Payment Details (Simulated)</h2>
            <div className="form-group">
              <label className="form-label">Card Number</label>
              <input type="text" name="cardNumber" className="form-input" placeholder="0000 0000 0000 0000" value={payment.cardNumber} onChange={handlePaymentChange} required />
            </div>
            <div className="grid grid-cols-2" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
              <div className="form-group">
                <label className="form-label">Expiry Date</label>
                <input type="text" name="expiry" className="form-input" placeholder="MM/YY" value={payment.expiry} onChange={handlePaymentChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">CVC</label>
                <input type="text" name="cvc" className="form-input" placeholder="123" value={payment.cvc} onChange={handlePaymentChange} required />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '2rem', padding: '1rem', fontSize: '1.25rem' }} disabled={loading}>
            {loading ? 'Processing...' : `Place Order ($${getCartTotal().toFixed(2)})`}
          </button>
        </form>

        <div className="card" style={{ height: 'fit-content', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Order Summary</h2>
          <div className="cart-items" style={{ marginBottom: '1rem' }}>
            {cart.map(item => (
              <div key={item.product._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{item.quantity}x {item.product.name}</span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '1.25rem', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span style={{ color: 'var(--primary-color)' }}>${getCartTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
