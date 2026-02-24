import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LogoLoop from '../../components/LogoLoop';
import PageHero from '../../components/PageHero';
import { db } from '../../config/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

const Clients = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClients = async () => {
            const CACHE_KEY = 'nira_clients_full_data';
            const CACHE_TIME_KEY = 'nira_clients_full_timestamp';
            const EXPIRATION_MS = 10 * 60 * 1000; // 10 minutes

            try {
                setLoading(true);

                // 1. Check Cache
                const cachedData = localStorage.getItem(CACHE_KEY);
                const cachedTime = localStorage.getItem(CACHE_TIME_KEY);
                const now = Date.now();

                if (cachedData && cachedTime && (now - parseInt(cachedTime) < EXPIRATION_MS)) {
                    setClients(JSON.parse(cachedData));
                    setLoading(false);
                    return;
                }

                // 2. Fetch from Firebase
                const clientsRef = collection(db, 'clients');
                const q = query(clientsRef, orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q);

                const formattedLogos = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    return {
                        src: data.photo,
                        alt: data.name,
                        title: data.name
                    };
                });

                setClients(formattedLogos);

                // 3. Update Cache
                localStorage.setItem(CACHE_KEY, JSON.stringify(formattedLogos));
                localStorage.setItem(CACHE_TIME_KEY, now.toString());

            } catch (err) {
                console.error('Error fetching clients:', err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchClients();
    }, []);

    return (
        <div className="page-wrapper plus-jakarta-sans">
            <PageHero
                path={['Home', 'About Us', 'Clients']}
                backgroundImage="/images/hero/Client handshake.avif"
            />

            {/* Logo Loop Section */}
            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ color: 'black', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Trusted By Top Brands</h2>
                        <p style={{ color: '#666', maxWidth: '700px', margin: '0 auto' }}>We are proud to serve some of the biggest names in the industry, delivering precision engineering through our automated wire form bending solutions.</p>
                    </div>

                    {!loading && clients.length > 0 ? (
                        <div style={{ height: '140px', position: 'relative', overflow: 'hidden', marginBottom: '4rem' }}>
                            <LogoLoop
                                logos={clients}
                                speed={40}
                                direction="left"
                                logoHeight={80}
                                gap={100}
                                hoverSpeed={0}
                                scaleOnHover
                                fadeOut
                                fadeOutColor="#ffffff"
                                ariaLabel="Our Clients"
                            />
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                            {loading ? 'Discovering our partners...' : 'Client partners list coming soon.'}
                        </div>
                    )}
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{ background: '#f9f9f9' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ color: 'black', textTransform: 'uppercase', letterSpacing: '2px' }}>What Our Clients Say</h2>
                        <div style={{ width: '80px', height: '4px', background: '#FFC03D', margin: '1.5rem auto 0' }}></div>
                    </div>
                    <div className="grid grid-2">
                        <motion.div
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '3rem',
                                border: '1px solid #eee',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
                                cursor: 'default'
                            }}
                        >
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', color: '#FFC03D' }}>
                                {[...Array(5)].map((_, i) => <span key={i} style={{ fontSize: '1.2rem' }}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '2rem', color: '#444', lineHeight: '1.8' }}>
                                "Nira Industries has been our go-to partner for complex wire forms. Their ability to deliver on tight deadlines without compromising quality is unmatched."
                            </p>
                            <div>
                                <h4 style={{ marginBottom: '0.2rem', color: 'black', fontWeight: '800' }}>Satish Sen</h4>
                                <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Plant Head, AutoCorp</span>
                            </div>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '3rem',
                                border: '1px solid #eee',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
                                cursor: 'default'
                            }}
                        >
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', color: '#FFC03D' }}>
                                {[...Array(5)].map((_, i) => <span key={i} style={{ fontSize: '1.2rem' }}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '2rem', color: '#444', lineHeight: '1.8' }}>
                                "Exceptional quality control and responsive support. They truly understand the needs of the automotive sector and the precision required for modern seating systems."
                            </p>
                            <div>
                                <h4 style={{ marginBottom: '0.2rem', color: 'black', fontWeight: '800' }}>Ankita Shah</h4>
                                <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>QA Manager, TechMech</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Clients;
