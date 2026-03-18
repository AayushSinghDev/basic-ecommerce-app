import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../api';

const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  const handleOrder = async () => {
    setLoading(true);
    try {
      const items = cart.map(i => ({ product_id: i.id, quantity: i.quantity }));
      const res = await placeOrder({ items });
      setOrderId(res.data.order.id);
      clearCart();
      setSuccess(true);
    } catch (e) {
      alert(e.response?.data?.error || 'Order failed');
    }
    setLoading(false);
  };

  if (success) return (
    <div style={styles.success}>
      <div style={styles.successBox}>
        <p style={styles.tick}>✅</p>
        <h2>Order Placed Successfully!</h2>
        <p>Order ID: <strong>#{orderId}</strong></p>
        <p style={{color:'#888'}}>Thank you for your purchase!</p>
        <button onClick={() => navigate('/orders')} style={styles.btn}>View My Orders</button>
        <button onClick={() => navigate('/')} style={{...styles.btn, background:'#1a1a2e', marginLeft:'12px'}}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div style={styles.page}>
      <h2>Order Summary</h2>
      <div style={styles.box}>
        {cart.map(item => (
          <div key={item.id} style={styles.row}>
            <span>{item.name} × {item.quantity}</span>
            <span>₹{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        ))}
        <div style={styles.divider} />
        <div style={{...styles.row, fontWeight:'bold', fontSize:'18px'}}>
          <span>Total</span>
          <span>₹{total.toLocaleString()}</span>
        </div>
        <div style={styles.note}>
          <p>💳 Payment simulation — no real payment required</p>
        </div>
        <button onClick={handleOrder} disabled={loading} style={styles.btn}>
          {loading ? 'Placing Order...' : 'Place Order ✓'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: { padding:'24px', maxWidth:'600px', margin:'0 auto' },
  box: { background:'#fff', borderRadius:'12px', padding:'24px', boxShadow:'0 4px 20px rgba(0,0,0,0.08)' },
  row: { display:'flex', justifyContent:'space-between', padding:'8px 0', fontSize:'15px' },
  divider: { borderTop:'1px solid #eee', margin:'12px 0' },
  note: { background:'#fff8e1', borderRadius:'8px', padding:'12px', margin:'16px 0', color:'#666', fontSize:'13px' },
  btn: { width:'auto', padding:'12px 28px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'15px', marginTop:'8px' },
  success: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'60vh' },
  successBox: { textAlign:'center', background:'#fff', padding:'48px', borderRadius:'16px', boxShadow:'0 4px 24px rgba(0,0,0,0.1)' },
  tick: { fontSize:'60px', margin:0 },
};

export default Checkout;
