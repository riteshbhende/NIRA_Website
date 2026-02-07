import { motion } from 'framer-motion';
import LogoLoop from '../components/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const clientLogos = [
    { node: <SiReact size={40} color="#61DAFB" />, title: "AutoCorp", href: "#" },
    { node: <SiNextdotjs size={40} color="black" />, title: "TechMech", href: "#" },
    { node: <SiTypescript size={40} color="#3178C6" />, title: "PrecisionWorks", href: "#" },
    { node: <SiTailwindcss size={40} color="#06B6D4" />, title: "FutureInd", href: "#" },
    { node: <SiReact size={40} color="#FFC03D" />, title: "AmberSteel", href: "#" },
    { node: <SiNextdotjs size={40} color="#333" />, title: "IronStrong", href: "#" },
];

const Clients = () => {
    return (
        <div className="page-wrapper">
            {/* Page Header */}
            <section style={{
                background: 'var(--text-heading)',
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
                    <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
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
                            whileHover={{ y: -5 }}
                            style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}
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
                            whileHover={{ y: -5 }}
                            style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}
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
