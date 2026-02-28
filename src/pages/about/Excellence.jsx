import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';
import { Target, Users, TrendingUp, ShieldCheck } from 'lucide-react';

const Excellence = () => {
    const styles = {
        mainSection: {
            padding: '8rem 1.5rem',
            backgroundColor: '#ffffff'
        },
        themedSection: {
            position: 'relative',
            padding: '10rem 1.5rem',
            backgroundImage: "url('/images/hero/team-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        },
        overlay: {
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.9)'
        }
    };

    return (
        <div className="page-wrapper" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <PageHero
                path={['Home', 'About Us', 'Business Excellence']}
                backgroundImage="/images/hero/Business Excellence.avif"
            />

            {/* 1. Business Excellence Section */}
            <section style={{ padding: '6rem 1.5rem', backgroundColor: '#fff', position: 'relative', overflow: 'hidden' }}>
                {/* Background Wave Pattern (Subtle) */}
                <div style={{ position: 'absolute', top: 0, right: 0, opacity: 0.05, pointerEvents: 'none' }}>
                    <svg width="600" height="600" viewBox="0 0 600 600">
                        <path d="M0,300 C150,100 350,500 600,300" stroke="#000" fill="none" strokeWidth="1" />
                        <path d="M0,320 C150,120 350,520 600,320" stroke="#000" fill="none" strokeWidth="1" />
                        <path d="M0,340 C150,140 350,540 600,340" stroke="#000" fill="none" strokeWidth="1" />
                    </svg>
                </div>

                <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '400', color: '#666', marginBottom: '0.5rem', letterSpacing: '2px' }}>
                            BUSINESS <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>EXCELLENCE</span>
                        </h2>
                        <p style={{ color: '#666', fontSize: '1rem', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 4rem' }}>
                            We have adopted Total Productive Maintenance (TPM) & 5S as part of our operational excellence initiative. TPM & 5S helps us improve our efficiency and productivity and enables us to maintain and enhance the integrity of production and systems quality.
                        </p>
                    </motion.div>

                    {/* Excellence Diagram (The "House") */}
                    <motion.div
                        className="excellence-house"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}
                    >
                        {/* Roof */}
                        <div style={{
                            width: '100%',
                            height: '0',
                            borderLeft: '400px solid transparent',
                            borderRight: '400px solid transparent',
                            borderBottom: '100px solid #000',
                            position: 'relative',
                            marginBottom: '-2px'
                        }}>
                            <div style={{
                                position: 'absolute',
                                bottom: '-85px',
                                left: '-150px',
                                width: '300px',
                                color: '#fff',
                                fontSize: '1.8rem',
                                fontWeight: '700',
                                textAlign: 'center'
                            }}>
                                Business Excellence
                            </div>
                        </div>

                        {/* Pillars */}
                        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'stretch', padding: '0 40px', height: '280px', marginBottom: '-2px' }}>
                            {/* Pillar 1 */}
                            <div style={{ width: '85px', background: 'var(--primary-color)', borderRadius: '15px 15px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: '#000' }}>
                                <div style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontWeight: '800', fontSize: '0.9rem', textAlign: 'center' }}>
                                    Excellence <br /> <span style={{ fontSize: '0.75rem', fontWeight: '500' }}>(Lean Tools & TPM)</span>
                                </div>
                            </div>
                            {/* Pillar 2 */}
                            <div style={{ width: '85px', background: '#555', borderRadius: '15px 15px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: '#fff' }}>
                                <div style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontWeight: '600', fontSize: '0.9rem', textAlign: 'center' }}>
                                    Sustainability <br /> <span style={{ fontSize: '0.75rem', fontWeight: '400' }}>(Imbibe ESG Excellence)</span>
                                </div>
                            </div>
                            {/* Pillar 3 */}
                            <div style={{ width: '85px', background: 'var(--primary-color)', borderRadius: '15px 15px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: '#000' }}>
                                <div style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontWeight: '800', fontSize: '0.9rem', textAlign: 'center' }}>
                                    Quality & Environment <br /> <span style={{ fontSize: '0.75rem', fontWeight: '500' }}>Management System (IATF...)</span>
                                </div>
                            </div>
                            {/* Pillar 4 */}
                            <div style={{ width: '85px', background: '#999', borderRadius: '15px 15px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', color: '#fff' }}>
                                <div style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap', fontWeight: '600', fontSize: '0.9rem', textAlign: 'center' }}>
                                    Safety & Health <br /> <span style={{ fontSize: '0.75rem', fontWeight: '400' }}>Management (ISO45001)</span>
                                </div>
                            </div>
                        </div>

                        {/* Base */}
                        <div style={{ background: '#000', padding: '1.5rem', color: '#fff' }}>
                            <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: '800', letterSpacing: '1px' }}>LONG TERM PHILOSOPHY</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#ccc' }}>
                                Continuously strive for customer Satisfaction by focusing on people, process & System improvement
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 2. Discover Our Strengths Section */}
            <section style={{ padding: '6rem 1.5rem', backgroundColor: '#fdfdfd' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '400', color: '#666', textAlign: 'center', marginBottom: '5rem', letterSpacing: '2px' }}>
                        DISCOVER OUR <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>STRENGTHS</span>
                    </h2>

                    <div className="strengths-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem 2rem' }}>
                        {/* 01 Sustainability */}
                        <motion.div className="strength-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary-color)', lineHeight: '1' }}>01</span>
                                <div>
                                    <h3 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '1.5rem', fontWeight: '700' }}>Sustainability</h3>
                                    <p style={{ color: '#666', lineHeight: '1.6' }}>Passed Scania (SAQ Platform) & John Deere (Ecovadis Platform)</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* 02 Robust System */}
                        <motion.div className="strength-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary-color)', lineHeight: '1' }}>02</span>
                                <div>
                                    <h3 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '1.5rem', fontWeight: '700' }}>Robust System</h3>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#666', lineHeight: '1.8' }}>
                                        <li>• Business Excellence</li>
                                        <li>• SAP HANA</li>
                                        <li>• Single Piece Flow</li>
                                        <li>• Cellular Manufacturing</li>
                                        <li>• Practicing TPM, Kanban, Most</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        {/* 03 Material */}
                        <motion.div className="strength-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary-color)', lineHeight: '1' }}>03</span>
                                <div>
                                    <h3 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '1.5rem', fontWeight: '700' }}>Material</h3>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#666', lineHeight: '1.8' }}>
                                        <li>• Monthly Buying of more than 3000 T raw material (1 - 20 mm)</li>
                                        <li>• CR/HR/ Coated and High Strength Material</li>
                                        <li>• Carbon, Alloy & Military grade special steel</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        {/* 04 Tool Room */}
                        <motion.div className="strength-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary-color)', lineHeight: '1' }}>04</span>
                                <div>
                                    <h3 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '1.5rem', fontWeight: '700' }}>Tool Room</h3>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#666', lineHeight: '1.8' }}>
                                        <li>• State Of The Art Facility</li>
                                        <li>• Dedicated Design team of 40+ Engineers</li>
                                        <li>• Use latest softwares- Catia V5, Siemens Nx, Pro-E, Inventor, Think3, Hyper Mesh, LS-Dyna and Radios</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        {/* 05 Development Center */}
                        <motion.div className="strength-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary-color)', lineHeight: '1' }}>05</span>
                                <div>
                                    <h3 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '1.5rem', fontWeight: '700' }}>Development Center</h3>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#666', lineHeight: '1.8' }}>
                                        <li>• Speedy Development of Proto Parts & Initial Build Samples</li>
                                        <li>• In-house design and manufacturing of Welding/ Assembly Fixtures</li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section >

            {/* 2. Why Work With Us Section */}
            <section className="themedSection themed-bg" style={styles.themedSection}>
                <div style={styles.overlay} />
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mobile-h2"
                        style={{
                            fontSize: '3rem',
                            fontWeight: '300',
                            letterSpacing: '0.15em',
                            marginBottom: '2.5rem',
                            textTransform: 'uppercase',
                            color: '#111'
                        }}
                    >
                        WHY WORK <span style={{ color: 'var(--primary-color)', fontWeight: '800' }}>WITH US?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mobile-p"
                        style={{
                            fontSize: '1.2rem',
                            color: '#333',
                            lineHeight: '1.8',
                            fontWeight: '400'
                        }}
                    >
                        At NIRA Industries, our people are our greatest strength. We foster a culture of innovation, continuous improvement, and teamwork, where employees are encouraged to learn and grow. We offer opportunities to work on advanced manufacturing projects in a supportive environment that values integrity, skill development, and long-term careers growth.
                    </motion.p>
                </div>
            </section>
            <style>{`
                @media (max-width: 1024px) {
                    section {
                        padding: 4rem 1.5rem !important;
                    }
                    .mobile-h2 {
                        font-size: 1.8rem !important;
                        text-align: center !important;
                    }
                    .mobile-p {
                        font-size: 1rem !important;
                    }
                    
                    /* Excellence House Resizing */
                    .excellence-house {
                        transform: scale(0.65) !important;
                        transform-origin: center top !important;
                        margin-bottom: -100px !important;
                    }
                    @media (max-width: 480px) {
                        .excellence-house {
                            transform: scale(0.45) !important;
                            margin-bottom: -180px !important;
                        }
                    }

                    /* Strengths Section */
                    .strengths-grid {
                        grid-template-columns: 1fr !important;
                        gap: 2.5rem !important;
                    }
                    .strength-card {
                        text-align: center !important;
                    }
                    .strength-card > div {
                        flex-direction: column !important;
                        align-items: center !important;
                        gap: 1rem !important;
                    }
                    .strength-card h3 {
                        font-size: 1.4rem !important;
                        margin-bottom: 1rem !important;
                    }
                    
                    /* Themed Background */
                    .themed-bg {
                        background-attachment: scroll !important;
                        padding: 6rem 1.5rem !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Excellence;
