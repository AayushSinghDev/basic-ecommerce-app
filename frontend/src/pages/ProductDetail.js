import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct } from '../api';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    getProduct(id).then(r => setProduct(r.data)).catch(() => navigate('/'));
  }, [id]);

  if (!product) return <p style={{textAlign:'center',padding:'40px'}}>Loading...</p>;

  return (
    <div style={styles.page}>
      <button onClick={() => navigate(-1)} style={styles.back}>← Back</button>
      <div style={styles.container}>
        <img src={product.image_url} alt={product.name} style={styles.img} />
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.desc}>{product.description}</p>
          <p style={styles.price}>₹{parseFloat(product.price).toLocaleString()}</p>
          <p style={styles.stock}>In Stock: {product.stock} units</p>
          <button onClick={() => { addToCart(product); navigate('/cart'); }} style={styles.btn} disabled={product.stock === 0}>
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart 🛒'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding:'24px', maxWidth:'1000px', margin:'0 auto' },
  back: { background:'none', border:'none', color:'#1a1a2e', cursor:'pointer', fontSize:'16px', marginBottom:'20px' },
  container: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'40px', background:'#fff', borderRadius:'12px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' },
  img: { width:'100%', height:'400px', objectFit:'cover' },
  info: { padding:'32px 32px 32px 0', display:'flex', flexDirection:'column', gap:'12px' },
  category: { background:'#f0f0f0', padding:'4px 12px', borderRadius:'20px', fontSize:'12px', width:'fit-content' },
  name: { margin:0, fontSize:'28px', color:'#1a1a2e' },
  desc: { color:'#666', lineHeight:1.6 },
  price: { fontSize:'28px', fontWeight:'bold', color:'#e94560', margin:0 },
  stock: { color:'#888', fontSize:'14px' },
  btn: { padding:'14px 24px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'16px' },
};

export default ProductDetail;
