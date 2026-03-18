import React, { useEffect, useState } from 'react';
import { getProducts, createProduct, deleteProduct } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name:'', description:'', price:'', image_url:'', category:'', stock:'' });
  const [msg, setMsg] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/');
    loadProducts();
  }, [user]);

  const loadProducts = () => getProducts({}).then(r => setProducts(r.data));

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createProduct(form);
      setMsg('✅ Product created!');
      setForm({ name:'', description:'', price:'', image_url:'', category:'', stock:'' });
      loadProducts();
    } catch (err) { setMsg('❌ ' + (err.response?.data?.error || 'Error')); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div style={styles.page}>
      <h2>Admin Panel</h2>
      <div style={styles.grid}>
        <div style={styles.formCard}>
          <h3>Add New Product</h3>
          {msg && <p style={{color: msg.includes('✅') ? 'green' : 'red'}}>{msg}</p>}
          <form onSubmit={handleCreate}>
            {['name','description','price','image_url','category','stock'].map(field => (
              <input key={field} placeholder={field.replace('_',' ').toUpperCase()} value={form[field]}
                onChange={e => setForm({...form, [field]: e.target.value})} style={styles.input} required={field !== 'description' && field !== 'image_url'} />
            ))}
            <button type="submit" style={styles.btn}>Add Product</button>
          </form>
        </div>
        <div style={styles.list}>
          <h3>All Products ({products.length})</h3>
          {products.map(p => (
            <div key={p.id} style={styles.item}>
              <div>
                <p style={styles.name}>{p.name}</p>
                <p style={styles.meta}>₹{p.price} | Stock: {p.stock} | {p.category}</p>
              </div>
              <button onClick={() => handleDelete(p.id)} style={styles.delBtn}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding:'24px', maxWidth:'1100px', margin:'0 auto' },
  grid: { display:'grid', gridTemplateColumns:'400px 1fr', gap:'24px' },
  formCard: { background:'#fff', padding:'24px', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.07)' },
  input: { width:'100%', padding:'10px 12px', marginBottom:'10px', border:'1px solid #ddd', borderRadius:'6px', fontSize:'13px', boxSizing:'border-box' },
  btn: { width:'100%', padding:'11px', background:'#e94560', color:'#fff', border:'none', borderRadius:'6px', cursor:'pointer', fontWeight:'bold' },
  list: { background:'#fff', padding:'24px', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.07)' },
  item: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 0', borderBottom:'1px solid #f0f0f0' },
  name: { margin:0, fontWeight:'600', fontSize:'14px' },
  meta: { margin:'2px 0 0', color:'#888', fontSize:'12px' },
  delBtn: { background:'#fff0f0', color:'#e94560', border:'1px solid #ffcdd2', padding:'5px 12px', borderRadius:'4px', cursor:'pointer', fontSize:'12px' },
};

export default Admin;
