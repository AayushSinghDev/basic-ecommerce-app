import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) return navigate('/login');
    navigate('/checkout');
  };

  if (!cart.length) return (
    <div style={styles.empty}>
      <p>🛒 Your cart is empty</p>
      <button onClick={() => navigate('/')} style={styles.shopBtn}>Shop Now</button>
    </div>
  );

  return (
    <div style={styles.page}>
      <h2>Shopping Cart ({cart.length} items)</h2>
      {cart.map(item => (
        <div key={item.id} style={styles.item}>
          <img src={item.image_url} alt={item.name} style={styles.img} />
          <div style={styles.info}>
            <p style={styles.name}>{item.name}</p>
            <p style={styles.price}>₹{parseFloat(item.price).toLocaleString()}</p>
          </div>
          <div style={styles.qty}>
            <button onClick={() => updateQty(item.id, item.quantity - 1)} style={styles.qtyBtn}>-</button>
            <span style={styles.qtyNum}>{item.quantity}</span>
            <button onClick={() => updateQty(item.id, item.quantity + 1)} style={styles.qtyBtn}>+</button>
          </div>
          <p style={styles.subtotal}>₹{(item.price * item.quantity).toLocaleString()}</p>
          <button onClick={() => removeFromCart(item.id)} style={styles.remove}>✕</button>
        </div>
      ))}
      <div style={styles.footer}>
        <button onClick={clearCart} style={styles.clearBtn}>Clear Cart</button>
        <div style={styles.totalBox}>
          <p style={styles.total}>Total: ₹{total.toLocaleString()}</p>
          <button onClick={handleCheckout} style={styles.checkoutBtn}>Proceed to Checkout →</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding:'24px', maxWidth:'800px', margin:'0 auto' },
  empty: { textAlign:'center', padding:'80px', fontSize:'20px' },
  shopBtn: { marginTop:'16px', padding:'10px 24px', background:'#e94560', color:'#fff', border:'none', borderRadius:'6px', cursor:'pointer' },
  item: { display:'flex', alignItems:'center', gap:'16px', background:'#fff', borderRadius:'8px', padding:'16px', marginBottom:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  img: { width:'80px', height:'80px', objectFit:'cover', borderRadius:'6px' },
  info: { flex:1 },
  name: { fontWeight:'600', margin:0 },
  price: { color:'#888', margin:'4px 0 0', fontSize:'14px' },
  qty: { display:'flex', alignItems:'center', gap:'8px' },
  qtyBtn: { width:'28px', height:'28px', border:'1px solid #ddd', background:'#f5f5f5', cursor:'pointer', borderRadius:'4px', fontWeight:'bold' },
  qtyNum: { fontWeight:'600', minWidth:'24px', textAlign:'center' },
  subtotal: { fontWeight:'700', color:'#1a1a2e', minWidth:'80px', textAlign:'right' },
  remove: { background:'none', border:'none', color:'#e94560', cursor:'pointer', fontSize:'16px' },
  footer: { display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'20px' },
  clearBtn: { background:'none', border:'1px solid #ddd', padding:'8px 16px', borderRadius:'6px', cursor:'pointer' },
  totalBox: { display:'flex', alignItems:'center', gap:'16px' },
  total: { fontSize:'20px', fontWeight:'bold', margin:0 },
  checkoutBtn: { padding:'12px 24px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'15px' },
};

export default Cart;
