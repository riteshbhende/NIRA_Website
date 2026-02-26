import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Migration to Firebase pending for Products module
        // Only Clients module is migrated in this step
        setProducts([
            { id: 1, name: 'CNC Wire Bending Assembly', description: 'Precision 3D wire formed assembly for automotive seating systems.', image_url: '/images/Products/CNC_road_assembly.jpg.jpeg', category: 'Automotive' },
            { id: 2, name: 'Industrial Wire Form A', description: 'High-durability metal wires for industrial applications.', image_url: '/images/Products/CNC_wires.png', category: 'Industrial' },
            { id: 3, name: 'Custom Bent Components', description: 'Specialized bent metal parts tailored for unique engineering requirements.', image_url: '/images/Products/Custom_bent.jpg.jpeg', category: 'Manufacturing' },
            { id: 4, name: 'Foam Wire Inserts', description: 'High-quality wire inserts designed for automotive foam seating components.', image_url: '/images/Products/foam_wire_final.jpg.jpeg', category: 'Automotive' },
            { id: 5, name: 'Zigzag Springs', description: 'Durable zigzag springs used in heavy-duty automotive and furniture seating.', image_url: '/images/Products/product-zigzag.jpg.jpeg', category: 'Seating Systems' },
            { id: 6, name: 'Precision Stamping Parts', description: 'High-precision sheet metal stamping components for various industrial sectors.', image_url: '/images/Products/stamping.png', category: 'Sheet Metal' },
        ]);
    }, []);

    return (
        <div className="page-wrapper">
            <PageHero
                path={['Home', 'Products']}
                backgroundImage="/images/hero/Products.jpg"
            />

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
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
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
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="container"
                >
                    <h2 style={{ marginBottom: '1.5rem', color: 'black' }}>Need a Custom Solution?</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', color: 'var(--text-dark)' }}>
                        We specialize in custom manufacturing. Send us your drawings or requirements, and we'll provide a competitive quote.
                    </p>
                    <Link to="/contact" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
                        Enquire Now
                    </Link>
                </motion.div>
            </section>
        </div>
    );
};

export default Products;
