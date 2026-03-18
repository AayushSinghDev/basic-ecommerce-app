import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🛍️ ShopEase</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Products</Link>
        {user ? (
          <>
            <Link to="/orders" style={styles.link}>My Orders</Link>
            {user.role === 'admin' && <Link to="/admin" style={styles.link}>Admin</Link>}
            <span style={styles.email}>{user.name}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={{...styles.link, ...styles.registerBtn}}>Register</Link>
          </>
        )}
        <Link to="/cart" style={styles.cart}>🛒 {count > 0 && <span style={styles.badge}>{count}</span>}</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 24px', background:'#1a1a2e', color:'#fff', position:'sticky', top:0, zIndex:100 },
  brand: { color:'#e94560', fontWeight:'bold', fontSize:'22px', textDecoration:'none' },
  links: { display:'flex', alignItems:'center', gap:'16px' },
  link: { color:'#fff', textDecoration:'none', fontSize:'14px' },
  registerBtn: { background:'#e94560', padding:'6px 14px', borderRadius:'20px' },
  btn: { background:'transparent', border:'1px solid #e94560', color:'#e94560', padding:'5px 12px', borderRadius:'4px', cursor:'pointer' },
  email: { color:'#aaa', fontSize:'13px' },
  cart: { color:'#fff', textDecoration:'none', fontSize:'20px', position:'relative' },
  badge: { background:'#e94560', color:'#fff', borderRadius:'50%', fontSize:'10px', padding:'2px 5px', position:'absolute', top:'-8px', right:'-8px' },
};

export default Navbar;
