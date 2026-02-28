import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Factory, Settings, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

const SubPage = ({
    title,
    category,
    description,
    image,
    overview,
    capabilities = [],
    applications = [],
    qualityPoints = [],
    stats = []
}) => {
    const breadcrumbPath = ['Home', category, title];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <div className="page-wrapper" style={{ background: '#fff' }}>
            <PageHero
                path={breadcrumbPath}
                backgroundImage={image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"}
            />

            {/* Segment Overview */}
            <section className="section" style={{ padding: '6rem 0', background: '#fff' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem', color: '#111' }}>
                                Precision Solutions for <span style={{ color: 'var(--primary-color)' }}>{title}</span>
                            </h2>
                            <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: '#555', marginBottom: '2rem' }}>
                                {description}
                            </p>
                            {overview && (
                                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#666' }}>
                                    {overview}
                                </p>
                            )}
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            style={{ position: 'relative' }}
                        >
                            <img
                                src={image}
                                alt={title}
                                className="segment-overview-img"
                                style={{ width: '100%', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: '-20px',
                                right: '-20px',
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '12px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                borderLeft: '5px solid var(--primary-color)'
                            }} className="mobile-hide">
                                <Award size={32} color="var(--primary-color)" />
                                <h4 style={{ margin: '0.5rem 0 0', fontSize: '1rem', fontWeight: '700' }}>Industry Certified</h4>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>Highest Grade Manufacturing</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Capabilities */}
            {capabilities.length > 0 && (
                <section className="section" style={{ background: '#fcfcfc', padding: '6rem 0' }}>
                    <div className="container">
                        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                            <h3 style={{ fontSize: '2rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
                                Core <span style={{ color: 'var(--primary-color)' }}>Capabilities</span>
                            </h3>
                            <div style={{ width: '60px', height: '4px', background: 'var(--primary-color)', margin: '1.5rem auto' }} />
                        </div>
                        <div className="grid grid-3" style={{ gap: '2rem' }}>
                            {capabilities.map((cap, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="capability-card"
                                    style={{
                                        padding: '2.5rem',
                                        background: 'white',
                                        borderRadius: '12px',
                                        border: '1px solid #eee',
                                        transition: 'all 0.3s'
                                    }}
                                    whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.05)', borderColor: 'var(--primary-color)' }}
                                >
                                    <div style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
                                        {cap.icon || <Zap size={40} />}
                                    </div>
                                    <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>{cap.title}</h4>
                                    <p style={{ color: '#777', lineHeight: '1.6', fontSize: '0.95rem' }}>{cap.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Applications & Products */}
            {applications.length > 0 && (
                <section className="section" style={{ padding: '6rem 0' }}>
                    <div className="container">
                        <div className="grid grid-2" style={{ gap: '5rem', alignItems: 'center' }}>
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="application-img-container"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1541818123136-11f81a704603?auto=format&fit=crop&q=80"
                                    alt="Applications"
                                    style={{ width: '100%', borderRadius: '16px', filter: 'grayscale(100%)' }}
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '2rem' }}>Typical <span style={{ color: 'var(--primary-color)' }}>Applications</span></h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }} className="applications-list">
                                    {applications.map((app, idx) => (
                                        <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                            <div style={{ marginTop: '3px' }}>
                                                <CheckCircle2 size={20} color="var(--primary-color)" />
                                            </div>
                                            <div>
                                                <h5 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.25rem' }}>{app.title || app}</h5>
                                                {app.description && <p style={{ fontSize: '0.9rem', color: '#777', margin: 0 }}>{app.description}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
            )}

            {/* Quality & Standards Section */}
            <section className="section" style={{ background: '#111', color: 'white', padding: '6rem 0' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ alignItems: 'center' }}>
                        <div>
                            <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem' }}>Quality & <span style={{ color: 'var(--primary-color)' }}>Safety focus</span></h3>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                                We maintain the highest standards of quality control for {title}. Our processes are designed to ensure safety-critical performance and durability in every component we ship.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem' }}>
                                {qualityPoints.length > 0 ? qualityPoints.map((point, idx) => (
                                    <div key={idx} className="quality-point" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1.25rem', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                        <ShieldCheck size={18} color="var(--primary-color)" />
                                        <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{point}</span>
                                    </div>
                                )) : (
                                    ['IATF 16949 Focus', 'PPAP Documentation', '100% Dimensional Check', 'Material Traceability'].map((point, idx) => (
                                        <div key={idx} className="quality-point" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1.25rem', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                            <ShieldCheck size={18} color="var(--primary-color)" />
                                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{point}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                        <div className="mobile-hide" style={{ textAlign: 'right' }}>
                            <Factory size={200} color="rgba(255,192,61,0.05)" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="section" style={{ padding: '8rem 0', textAlign: 'center' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="cta-box"
                        style={{
                            background: 'var(--primary-color)',
                            padding: '4rem 2rem',
                            borderRadius: '24px',
                            color: 'black'
                        }}
                    >
                        <h3 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '1.5rem' }}>Ready to partner with us?</h3>
                        <p style={{ fontSize: '1.2rem', fontWeight: '500', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                            Let's discuss how our precision engineering can elevate your {title} manufacturing projects.
                        </p>
                        <Link to="/contact">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                style={{
                                    background: 'black',
                                    color: 'white',
                                    border: 'none',
                                    padding: '1rem 3rem',
                                    borderRadius: '50px',
                                    fontSize: '1.1rem',
                                    fontWeight: '800',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.75rem'
                                }}
                            >
                                GET A QUOTE <ArrowRight size={20} />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            <style>{`
                @media (max-width: 768px) {
                    .section {
                        padding: 3.5rem 0 !important;
                    }
                    h2 {
                        font-size: 1.8rem !important;
                        text-align: center;
                        line-height: 1.3 !important;
                    }
                    h3 {
                        font-size: 1.6rem !important;
                        text-align: center;
                    }
                    .grid-2, .grid-3 {
                        gap: 2.5rem !important;
                        grid-template-columns: 1fr !important;
                    }
                    .capability-card {
                        padding: 2rem 1.5rem !important;
                        text-align: center;
                    }
                    .capability-card div {
                        margin: 0 auto 1rem !important;
                    }
                    .capability-card h4 {
                        font-size: 1.2rem !important;
                        font-weight: 700 !important;
                    }
                    .capability-card p {
                        font-size: 0.9rem !important;
                        font-weight: 400 !important;
                        line-height: 1.6 !important;
                    }
                    .segment-overview-img {
                        border-radius: 12px !important;
                        box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
                        margin-top: 1rem;
                    }
                    .application-img-container {
                        margin-bottom: 2rem;
                    }
                    .applications-list {
                        grid-template-columns: 1fr !important;
                        gap: 1.25rem !important;
                    }
                    .quality-point {
                        padding: 0.6rem 1rem !important;
                        font-size: 0.8rem !important;
                        width: 100%;
                        justify-content: flex-start !important;
                    }
                    .cta-box {
                        padding: 3.5rem 1.5rem !important;
                        border-radius: 20px !important;
                    }
                    .cta-box h3 {
                        font-size: 1.8rem !important;
                        line-height: 1.2 !important;
                    }
                    .cta-box p {
                        font-size: 1.05rem !important;
                        margin-bottom: 2rem !important;
                    }
                    .cta-box button {
                        width: 100%;
                        justify-content: center;
                        padding: 1rem 1.5rem !important;
                        font-size: 1rem !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default SubPage;
