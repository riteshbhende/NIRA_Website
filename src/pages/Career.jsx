import { motion } from 'framer-motion';
import { Mail, Briefcase, MapPin, Clock } from 'lucide-react';

const Career = () => {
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
                        Join Our <span style={{ color: 'var(--primary-color)' }}>Team</span>
                    </motion.h1>
                    <p style={{ color: 'white', fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                        Build your career with a leader in precision manufacturing.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="section" style={{ background: 'white' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h2 style={{ color: 'black', marginBottom: '1.5rem' }}>Why Work With Us?</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-dark)', lineHeight: '1.8' }}>
                        At Nira Industries, we believe that our people are our greatest asset. We foster a culture of innovation,
                        continuous learning, and excellence. Whether you are an experienced professional or starting your career,
                        we provide opportunities to work on challenging projects and grow with us.
                    </p>
                </div>
            </section>

            {/* Open Positions */}
            <section className="section" style={{ background: 'var(--light-bg)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ color: 'var(--primary-dark)' }}>Current Openings</h2>
                    </div>

                    <div className="grid grid-2">
                        {/* Job Card 1 */}
                        <motion.div
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '2rem',
                                borderRadius: '8px',
                                boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
                                border: '1px solid transparent',
                                borderLeft: '4px solid var(--primary-color)'
                            }}
                        >
                            <h3 style={{ color: 'black', marginBottom: '0.5rem' }}>CNC Machine Operator</h3>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', color: '#666', fontSize: '0.9rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={16} /> Pune, MH</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Briefcase size={16} /> Full-time</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={16} /> 2+ Years Exp</span>
                            </div>
                            <p style={{ marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                Responsible for operating CNC wire bending machines, ensuring quality output, and routine maintenance of equipment.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}>View Details</button>
                                <a href="mailto:hr@niraind.com?subject=Application for CNC Machine Operator" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem', color: 'black' }}>Apply Now</a>
                            </div>
                        </motion.div>

                        {/* Job Card 2 */}
                        <motion.div
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '2rem',
                                borderRadius: '8px',
                                boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
                                border: '1px solid transparent',
                                borderLeft: '4px solid var(--primary-color)'
                            }}
                        >
                            <h3 style={{ color: 'black', marginBottom: '0.5rem' }}>Quality Inspector</h3>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', color: '#666', fontSize: '0.9rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={16} /> Nashik, MH</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Briefcase size={16} /> Full-time</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={16} /> 1-3 Years Exp</span>
                            </div>
                            <p style={{ marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                Inspect finished products for defects, ensure compliance with ISO standards, and maintain quality documentation.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}>View Details</button>
                                <a href="mailto:hr@niraind.com?subject=Application for Quality Inspector" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem', color: 'black' }}>Apply Now</a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA / Application */}
            <section className="section" style={{ background: 'white', textAlign: 'center' }}>
                <div className="container">
                    <div style={{ background: 'var(--text-heading)', borderRadius: '12px', padding: '3rem', color: 'white' }}>
                        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Don't see a matching role?</h2>
                        <p style={{ fontSize: '1.1rem', color: '#ccc', marginBottom: '2rem' }}>
                            We are always interested in meeting talented people. Send your resume to our HR team for future consideration.
                        </p>
                        <a href="mailto:hr@niraind.com" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Mail size={20} /> Email Your Resume
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Career;
