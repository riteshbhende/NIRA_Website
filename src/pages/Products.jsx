import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    async function fetchProducts() {
        setLoading(true);

        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('is_active', true)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching products:', error);
        } else {
            setProducts(data);
        }

        setLoading(false);
    }

    return (
        <div className="page-wrapper">
            {/* Page Header */}
            <section style={{
                background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80') center/cover fixed no-repeat`,
                color: 'white',
                padding: '8rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', marginBottom: '1rem' }}
                    >
                        Our <span style={{ color: 'var(--primary-color)' }}>Products</span>
                    </motion.h1>
                    <p style={{ color: 'white', fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                        Precision-engineered components for automotive, industrial, and consumer applications.
                    </p>
                </div>
            </section>

            {/* Products Grid */}
            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    {loading ? (
                        <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading products...</p>
                    ) : (
                        <div className="grid grid-3">
                            {products.map((product, idx) => (
                                <motion.div
                                    key={product.id || idx}
                                    className="card"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover="hover"
                                    variants={{
                                        hover: {
                                            y: -10,
                                            borderColor: 'var(--primary-color)'
                                        }
                                    }}
                                    style={{
                                        border: '1px solid #e2e8f0',
                                        borderRadius: '12px',
                                        padding: '2rem',
                                        background: 'white',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
                                    }}
                                >
                                    <motion.div
                                        variants={{
                                            hover: { borderColor: 'var(--primary-color)' }
                                        }}
                                        style={{
                                            width: '100%',
                                            height: '200px',
                                            borderRadius: '8px',
                                            background: '#f8fafc',
                                            marginBottom: '1.5rem',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: '1px solid #e2e8f0'
                                        }}>
                                        {product.image_url ? (
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <span style={{ color: '#94a3b8' }}>No Image</span>
                                        )}
                                    </motion.div>
                                    <h3 style={{ color: 'black', marginBottom: '1rem', fontSize: '1.5rem' }}>{product.name}</h3>
                                    <p style={{ color: 'var(--text-dark)', marginBottom: '1.5rem', lineHeight: '1.6' }}>{product.description}</p>
                                    <span style={{ display: 'block', marginBottom: '1rem', color: 'var(--primary-color)', fontWeight: '500' }}>{product.category}</span>

                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--light-bg)', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '1.5rem', color: 'black' }}>Need a Custom Solution?</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', color: 'var(--text-dark)' }}>
                        We specialize in custom manufacturing. Send us your drawings or requirements, and we'll provide a competitive quote.
                    </p>
                    <Link to="/contact" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
                        Enquire Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Products;
