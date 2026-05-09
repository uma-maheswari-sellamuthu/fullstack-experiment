import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="container animate-fade-in" style={{ textAlign: 'center', marginTop: '6rem' }}>
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem 2rem' }}>
        <CheckCircle size={80} color="var(--success)" style={{ margin: '0 auto 1.5rem' }} />
        <h1 style={{ color: 'var(--success)', marginBottom: '1rem' }}>Order Placed Successfully!</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '2rem' }}>
          Thank you for your purchase. Your order is currently being processed.
        </p>
        
        {orderId && (
          <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Order Reference Number:</span>
            <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', marginTop: '0.5rem', color: 'var(--primary-color)' }}>
              {orderId}
            </div>
          </div>
        )}

        <Link to="/" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
