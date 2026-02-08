import { motion } from 'framer-motion';
import { CheckCircle, Target, Users, Award } from 'lucide-react';

import { Star, Flag, Zap, Trophy, TrendingUp } from 'lucide-react';

const About = () => {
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
                        About <span style={{ color: 'var(--primary-color)' }}>NIRA Industries</span>
                    </motion.h1>
                    <p style={{ color: 'white', fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                        Pioneering precision manufacturing solutions since 2017.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
                        <div>
                            <h5 style={{ color: 'var(--primary-color)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Our Story</h5>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'black' }}>Manufacturing Excellence & Innovation</h2>
                            <p style={{ color: 'var(--text-dark)', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                Established in 2017, Nira Industries has rapidly grown into a trusted name in the manufacturing sector.
                                We specialize in high-precision CNC wire bending, rod formation, and stamping solutions for the automotive,
                                electrical, and industrial sectors.
                            </p>
                            <p style={{ color: 'var(--text-dark)', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                With state-of-the-art facilities in Pune and Nashik, we are committed to delivering quality,
                                efficiency, and innovation in every component we produce.
                            </p>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80"
                                alt="Factory Interior"
                                style={{ width: '100%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section" style={{ background: 'var(--light-bg)' }}>
                <div className="container">
                    <div className="grid grid-3">
                        <motion.div
                            whileHover={{ borderColor: 'var(--primary-color)', translateY: -5 }}
                            style={{
                                background: 'white',
                                padding: '2.5rem',
                                borderRadius: '12px',
                                border: '1px solid transparent', // Initial transparent border
                                boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s'
                            }}
                        >
                            <Target size={40} color="var(--primary-color)" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ marginBottom: '1rem', color: 'black' }}>Our Mission</h3>
                            <p style={{ color: 'var(--text-dark)', lineHeight: '1.6' }}>
                                To provide world-class manufacturing solutions that empower industries with precision, reliability, and speed.
                            </p>
                        </motion.div>
                        <motion.div
                            whileHover={{ borderColor: 'var(--primary-color)', translateY: -5 }}
                            style={{
                                background: 'white',
                                padding: '2.5rem',
                                borderRadius: '12px',
                                border: '1px solid transparent',
                                boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s'
                            }}
                        >
                            <Users size={40} color="var(--primary-color)" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ marginBottom: '1rem', color: 'black' }}>Our Values</h3>
                            <p style={{ color: 'var(--text-dark)', lineHeight: '1.6' }}>
                                Integrity, Innovation, and Customer-Centricity are at the core of everything we do.
                            </p>
                        </motion.div>
                        <motion.div
                            whileHover={{ borderColor: 'var(--primary-color)', translateY: -5 }}
                            style={{
                                background: 'white',
                                padding: '2.5rem',
                                borderRadius: '12px',
                                border: '1px solid transparent',
                                boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s'
                            }}
                        >
                            <Award size={40} color="var(--primary-color)" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ marginBottom: '1rem', color: 'black' }}>Our Vision</h3>
                            <p style={{ color: 'var(--text-dark)', lineHeight: '1.6' }}>
                                To be the global leader in precision component manufacturing, setting benchmarks for quality and sustainability.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>Our Journey</h2>
                        <p style={{ color: 'var(--text-dark)' }}>A timeline of our growth and milestones.</p>
                    </div>

                    <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
                        {/* Timeline Line */}
                        <div style={{
                            position: 'absolute',
                            left: '50%',
                            top: 0,
                            bottom: 0,
                            width: '4px',
                            background: 'var(--primary-color)', // Changed to theme color for visibility
                            transform: 'translateX(-50%)',
                            zIndex: 0
                        }}></div>

                        {/* Interactive Line Fill using Framer Motion could be added here, but static is fine for now. */}

                        {/* Timeline Items */}
                        {[
                            { year: '2017', title: 'Inception', subtitle: 'Pune, India', desc: 'Nira Industries was founded with a vision to revolutionize precision wire bending. Started operations with just 2 CNC machines.', icon: <Flag size={20} /> },
                            { year: '2019', title: 'Rapid Expansion', subtitle: 'Nashik Plant', desc: 'Expanded operations by opening a second manufacturing unit in Nashik to cater to growing demand from the automotive sector.', icon: <TrendingUp size={20} /> },
                            { year: '2021', title: 'Technological Upgrade', subtitle: 'Industry 4.0', desc: 'Upgraded all machinery to latest CNC standards and implemented heavy automation to increase efficiency by 200%.', icon: <Zap size={20} /> },
                            { year: '2023', title: 'Global Recognition', subtitle: 'Export Market', desc: 'Started exporting components to European markets. Received "Excellence in Manufacturing" award from AutoCorp.', icon: <Trophy size={20} /> }
                        ].map((item, index) => (
                            <TimelineItem key={index} item={item} index={index} />
                        ))}

                    </div>
                    {/* Final Star */}
                    <div style={{ position: 'relative', margin: '2rem auto 0', width: '40px', height: '40px', background: 'black', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', zIndex: 1 }}>
                        <Star size={20} />
                    </div>
                </div>
            </section>
        </div>
    );
};

// Custom Timeline Item Component
const TimelineItem = ({ item, index }) => {
    const isEven = index % 2 === 0;
    return (
        <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            style={{
                display: 'flex',
                justifyContent: isEven ? 'flex-end' : 'flex-start',
                alignItems: 'center',
                marginBottom: '4rem',
                position: 'relative',
                width: '100%'
            }}
        >
            {/* Content Box */}
            <motion.div
                whileHover={{
                    borderColor: 'var(--primary-color)',
                    translateY: -5
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                    width: '45%',
                    background: 'var(--light-bg)',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    borderTop: '4px solid var(--primary-color)', // Existing top border (accent)
                    borderLeft: '1px solid transparent', // Prepare other borders for hover
                    borderRight: '1px solid transparent',
                    borderBottom: '1px solid transparent',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                    position: 'relative',
                    textAlign: isEven ? 'right' : 'left',
                    zIndex: 1,
                    cursor: 'default'
                }}>
                <span style={{
                    display: 'inline-block',
                    padding: '0.2rem 0.8rem',
                    borderRadius: '20px',
                    background: 'var(--primary-color)',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    marginBottom: '0.5rem'
                }}>{item.year}</span>
                <h3 style={{ fontWeight: 'bold', color: 'black', marginBottom: '0.3rem' }}>{item.title}</h3>
                <h4 style={{ fontSize: '0.9rem', color: '#666', fontStyle: 'italic', marginBottom: '0.8rem' }}>{item.subtitle}</h4>
                <p style={{ color: 'var(--text-dark)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.desc}</p>
            </motion.div>

            {/* Center Icon */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '40px',
                height: '40px',
                background: 'var(--primary-color)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                zIndex: 2,
                border: '4px solid white'
            }}>
                {item.icon}
            </div>
        </motion.div>
    );
};
export default About;
