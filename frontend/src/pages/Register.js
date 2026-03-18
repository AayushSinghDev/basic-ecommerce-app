import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account 🛍️</h2>
        <p style={styles.sub}>Join ShopEase today</p>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input placeholder="Full Name" value={form.name}
            onChange={e => setForm({...form, name: e.target.value})} style={styles.input} required />
          <input placeholder="Email" type="email" value={form.email}
            onChange={e => setForm({...form, email: e.target.value})} style={styles.input} required />
          <input placeholder="Password (min 6 chars)" type="password" value={form.password}
            onChange={e => setForm({...form, password: e.target.value})} style={styles.input} required minLength={6} />
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <p style={styles.footer}>Already have an account? <Link to="/login" style={styles.link}>Login</Link></p>
      </div>
    </div>
  );
};

const styles = {
  page: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh', background:'#f5f5f5' },
  card: { background:'#fff', padding:'40px', borderRadius:'16px', boxShadow:'0 4px 24px rgba(0,0,0,0.1)', width:'100%', maxWidth:'400px' },
  title: { margin:'0 0 4px', color:'#1a1a2e', fontSize:'24px' },
  sub: { color:'#888', margin:'0 0 24px', fontSize:'14px' },
  error: { background:'#fff0f0', color:'#e94560', padding:'10px', borderRadius:'6px', marginBottom:'16px', fontSize:'14px' },
  input: { width:'100%', padding:'12px 14px', marginBottom:'12px', border:'1px solid #ddd', borderRadius:'8px', fontSize:'14px', boxSizing:'border-box' },
  btn: { width:'100%', padding:'13px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'15px' },
  footer: { textAlign:'center', marginTop:'16px', fontSize:'14px', color:'#666' },
  link: { color:'#e94560', textDecoration:'none', fontWeight:'600' },
};

export default Register;
