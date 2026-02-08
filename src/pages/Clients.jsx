import { motion } from 'framer-motion';
import LogoLoop from '../components/LogoLoop';
import { SiHonda, SiTesla, SiFord, SiBmw, SiToyota, SiVolkswagen } from 'react-icons/si';

const clientLogos = [
    { node: <SiTesla size={40} color="#E82127" />, title: "Tesla", href: "#" },
    { node: <SiFord size={40} color="#003478" />, title: "Ford", href: "#" },
    { node: <SiBmw size={40} color="#0066B1" />, title: "BMW", href: "#" },
    { node: <SiHonda size={40} color="#000000" />, title: "Honda", href: "#" },
    { node: <SiToyota size={40} color="#EB0A1E" />, title: "Toyota", href: "#" },
    { node: <SiVolkswagen size={40} color="#001E50" />, title: "Volkswagen", href: "#" },
];

const Clients = () => {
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
                        Our <span style={{ color: 'var(--primary-color)' }}>Clients</span>
                    </motion.h1>
                    <p style={{ color: 'white', fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                        Partnering with industry leaders to deliver excellence.
                    </p>
                </div>
            </section>

            {/* Logo Loop Section */}
            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ color: 'black', marginBottom: '1rem' }}>Trusted By Top Brands</h2>
                        <p style={{ color: 'var(--text-dark)' }}>We are proud to serve some of the biggest names in the industry.</p>
                    </div>

                    <div style={{ height: '120px', position: 'relative', overflow: 'hidden', marginBottom: '4rem' }}>
                        <LogoLoop
                            logos={clientLogos}
                            speed={50}
                            direction="left"
                            logoHeight={60}
                            gap={80}
                            hoverSpeed={0}
                            scaleOnHover
                            fadeOut
                            fadeOutColor="#ffffff"
                            ariaLabel="Our Clients"
                        />
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{ background: 'var(--light-bg)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ color: 'black' }}>What Our Clients Say</h2>
                    </div>
                    <div className="grid grid-2">
                        <motion.div
                            whileHover={{ y: -10, borderColor: 'var(--primary-color)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '2.5rem',
                                borderRadius: '12px',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                                border: '1px solid transparent',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
                                "Nira Industries has been our go-to partner for complex wire forms. Their ability to deliver on tight deadlines without compromising quality is unmatched."
                            </p>
                            <h4 style={{ marginBottom: '0.2rem', color: 'black' }}>Satish Sen</h4>
                            <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Plant Head, AutoCorp</span>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10, borderColor: 'var(--primary-color)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '2.5rem',
                                borderRadius: '12px',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                                border: '1px solid transparent',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
                                "Exceptional quality control and responsive support. They truly understand the needs of the automotive sector."
                            </p>
                            <h4 style={{ marginBottom: '0.2rem', color: 'black' }}>Ankita Shah</h4>
                            <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>QA Manager, TechMech</span>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Clients;
