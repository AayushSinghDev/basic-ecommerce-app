import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.sub}>Login to your account</p>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input placeholder="Email" type="email" value={form.email}
            onChange={e => setForm({...form, email: e.target.value})} style={styles.input} required />
          <input placeholder="Password" type="password" value={form.password}
            onChange={e => setForm({...form, password: e.target.value})} style={styles.input} required />
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={styles.footer}>Don't have an account? <Link to="/register" style={styles.link}>Register</Link></p>
        <p style={styles.demo}><strong>Admin:</strong> admin@shop.com / admin123</p>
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
  demo: { background:'#f0f8ff', padding:'10px', borderRadius:'6px', fontSize:'12px', color:'#555', marginTop:'16px', textAlign:'center' },
};

export default Login;
