import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyOrders } from '../api';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return navigate('/login');
    getMyOrders().then(r => { setOrders(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [user]);

  if (loading) return <p style={{textAlign:'center', padding:'40px'}}>Loading orders...</p>;

  return (
    <div style={styles.page}>
      <h2>My Orders</h2>
      {!orders.length ? (
        <div style={styles.empty}>
          <p>No orders yet!</p>
          <button onClick={() => navigate('/')} style={styles.shopBtn}>Start Shopping</button>
        </div>
      ) : orders.map(order => (
        <div key={order.id} style={styles.card}>
          <div style={styles.header}>
            <span style={styles.orderId}>Order #{order.id}</span>
            <span style={{...styles.status, background: order.status === 'placed' ? '#e8f5e9' : '#fff3e0', color: order.status === 'placed' ? '#2e7d32' : '#e65100'}}>
              {order.status.toUpperCase()}
            </span>
            <span style={styles.date}>{new Date(order.created_at).toLocaleDateString('en-IN')}</span>
          </div>
          <div style={styles.items}>
            {order.items?.map((item, i) => (
              <div key={i} style={styles.item}>
                <span>{item.name}</span>
                <span>× {item.quantity}</span>
                <span>₹{parseFloat(item.price).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div style={styles.total}>
            Total: <strong>₹{parseFloat(order.total_amount).toLocaleString()}</strong>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  page: { padding:'24px', maxWidth:'800px', margin:'0 auto' },
  empty: { textAlign:'center', padding:'60px', color:'#888' },
  shopBtn: { marginTop:'16px', padding:'10px 24px', background:'#e94560', color:'#fff', border:'none', borderRadius:'6px', cursor:'pointer' },
  card: { background:'#fff', borderRadius:'10px', padding:'20px', marginBottom:'16px', boxShadow:'0 2px 10px rgba(0,0,0,0.07)' },
  header: { display:'flex', alignItems:'center', gap:'12px', marginBottom:'14px' },
  orderId: { fontWeight:'700', fontSize:'16px', flex:1 },
  status: { padding:'4px 12px', borderRadius:'20px', fontSize:'11px', fontWeight:'700' },
  date: { color:'#888', fontSize:'13px' },
  items: { borderTop:'1px solid #f0f0f0', paddingTop:'12px' },
  item: { display:'flex', justifyContent:'space-between', padding:'6px 0', fontSize:'14px', color:'#555' },
  total: { borderTop:'1px solid #f0f0f0', paddingTop:'12px', marginTop:'8px', textAlign:'right', fontSize:'16px' },
};

export default Orders;
