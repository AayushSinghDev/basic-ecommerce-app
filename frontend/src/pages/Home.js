import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await getProducts({ search, category });
        setProducts(res.data);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetch();
  }, [search, category]);

  return (
    <div style={styles.page}>
      <div style={styles.filters}>
        <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={styles.input} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={styles.select}>
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Footwear">Footwear</option>
          <option value="Bags">Bags</option>
          <option value="Clothing">Clothing</option>
        </select>
      </div>
      {loading ? <p style={{textAlign:'center'}}>Loading...</p> : (
        <div style={styles.grid}>
          {products.map(p => (
            <div key={p.id} style={styles.card}>
              <Link to={`/product/${p.id}`}><img src={p.image_url} alt={p.name} style={styles.img} /></Link>
              <div style={styles.info}>
                <Link to={`/product/${p.id}`} style={styles.name}>{p.name}</Link>
                <p style={styles.category}>{p.category}</p>
                <p style={styles.price}>₹{parseFloat(p.price).toLocaleString()}</p>
                <p style={styles.stock}>Stock: {p.stock}</p>
                <button onClick={() => addToCart(p)} style={styles.btn} disabled={p.stock === 0}>
                  {p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { padding:'24px', maxWidth:'1200px', margin:'0 auto' },
  filters: { display:'flex', gap:'12px', marginBottom:'24px' },
  input: { flex:1, padding:'10px 14px', borderRadius:'8px', border:'1px solid #ddd', fontSize:'14px' },
  select: { padding:'10px 14px', borderRadius:'8px', border:'1px solid #ddd', fontSize:'14px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:'20px' },
  card: { background:'#fff', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.08)', overflow:'hidden' },
  img: { width:'100%', height:'200px', objectFit:'cover' },
  info: { padding:'14px' },
  name: { fontWeight:'600', fontSize:'15px', color:'#1a1a2e', textDecoration:'none', display:'block', marginBottom:'4px' },
  category: { color:'#888', fontSize:'12px', margin:'0 0 6px' },
  price: { color:'#e94560', fontWeight:'700', fontSize:'18px', margin:'0 0 4px' },
  stock: { color:'#888', fontSize:'12px', margin:'0 0 10px' },
  btn: { width:'100%', padding:'10px', background:'#1a1a2e', color:'#fff', border:'none', borderRadius:'6px', cursor:'pointer', fontWeight:'600' },
};

export default Home;
