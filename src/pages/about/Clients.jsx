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
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <h2 style={{ color: 'black', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Trusted By Top Brands</h2>
                        <p style={{ color: '#666', maxWidth: '700px', margin: '0 auto' }}>We are proud to serve some of the biggest names in the industry, delivering precision engineering through our automated wire form bending solutions.</p>
                    </motion.div>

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

            {/* Testimonials Section */}
            <section className="section" style={{ background: '#fff', overflow: 'hidden', padding: '6rem 0' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center', marginBottom: '5rem' }}
                    >
                        <h2 style={{ color: 'black', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: '300', fontSize: '2.5rem' }}>
                            Voices of <span style={{ color: 'var(--primary-color)', fontWeight: '800' }}>Clients</span>
                        </h2>
                        <div style={{ width: '60px', height: '4px', background: 'var(--primary-color)', margin: '1.5rem auto 0', borderRadius: '2px' }}></div>
                    </motion.div>

                    {/* Infinite Sliding Testimonials */}
                    <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
                        <motion.div
                            animate={{
                                x: [0, -1800], // Adjust based on total width
                            }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    duration: 35,
                                    ease: "linear",
                                },
                            }}
                            style={{
                                display: 'flex',
                                gap: '2rem',
                                padding: '1rem',
                                width: 'fit-content'
                            }}
                        >
                            {[
                                {
                                    name: "Satish Sen",
                                    role: "Plant Head, AutoCorp",
                                    text: "Nira Industries has been our go-to partner for complex wire forms. Their ability to deliver on tight deadlines without compromising quality is unmatched.",
                                    stars: 5
                                },
                                {
                                    name: "Ankita Shah",
                                    role: "QA Manager, TechMech",
                                    text: "Exceptional quality control and responsive support. They truly understand the needs of the automotive sector and the precision required for modern seating systems.",
                                    stars: 5
                                },
                                {
                                    name: "Vikram Rao",
                                    role: "Operations Director, Prime Logistics",
                                    text: "Collaborating with NIRA has streamlined our supply chain. Their innovative approach to high-volume wire forms is a game changer for our efficiency.",
                                    stars: 5
                                },
                                {
                                    name: "Priya Deshmukh",
                                    role: "Lead Engineer, Stellar Auto",
                                    text: "The consistency in quality and their proactive communication makes NIRA Industries a reliable partner for our tier-1 automotive supplies.",
                                    stars: 5
                                },
                                {
                                    name: "Col. Rajesh Khurana",
                                    role: "Defense Liaison",
                                    text: "Precision is critical for our defense projects, and NIRA delivers exactly what we need on every single order with absolute material traceability.",
                                    stars: 5
                                },
                                // Duplicate for seamless loop
                                {
                                    name: "Satish Sen",
                                    role: "Plant Head, AutoCorp",
                                    text: "Nira Industries has been our go-to partner for complex wire forms. Their ability to deliver on tight deadlines without compromising quality is unmatched.",
                                    stars: 5
                                },
                                {
                                    name: "Ankita Shah",
                                    role: "QA Manager, TechMech",
                                    text: "Exceptional quality control and responsive support. They truly understand the needs of the automotive sector and the precision required for modern seating systems.",
                                    stars: 5
                                }
                            ].map((testimonial, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{
                                        y: -5,
                                        scale: 1.02,
                                        borderColor: 'var(--primary-color)',
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
                                    }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        minWidth: '400px',
                                        maxWidth: '400px',
                                        background: '#f4f5f7', // Grey background
                                        padding: '3rem',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(0,0,0,0.05)',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <div>
                                        <div style={{ display: 'flex', gap: '0.3rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
                                            {[...Array(testimonial.stars)].map((_, i) => <span key={i} style={{ fontSize: '1rem' }}>★</span>)}
                                        </div>
                                        <p style={{ fontStyle: 'normal', fontSize: '1.05rem', marginBottom: '2rem', color: '#444', lineHeight: '1.7' }}>
                                            "{testimonial.text}"
                                        </p>
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: '0.2rem', color: '#111', fontWeight: '800', fontSize: '1.1rem' }}>{testimonial.name}</h4>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>{testimonial.role}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Clients;
