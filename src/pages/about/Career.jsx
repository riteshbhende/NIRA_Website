import { motion } from 'framer-motion';
import { Mail, Briefcase, MapPin, Clock } from 'lucide-react';
import PageHero from '../../components/PageHero';
import { AngledSlider } from '../../components/AngledSlider';

const Career = () => {
    const lifeImages = [
        { id: 1, url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800', title: 'Collaborative Environment' },
        { id: 2, url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800', title: 'Advanced Infrastructure' },
        { id: 3, url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800', title: 'Our Diverse Team' },
        { id: 4, url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800', title: 'Team Excellence' },
        { id: 5, url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800', title: 'Leadership & Mentorship' },
        { id: 6, url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800', title: 'Expert Engineering' },
    ];

    return (
        <div className="page-wrapper">
            <PageHero
                path={['Home', 'About Us', 'Career']}
                backgroundImage="/images/hero/Career.avif"
                backgroundPosition="center 60%"
            />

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

            {/* Life at NIRA Section */}
            <section className="section" style={{ background: '#fcfcfc', padding: '6rem 0', overflow: 'hidden' }}>
                <div className="container" style={{ marginBottom: '3rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h5 style={{ color: 'var(--primary-color)', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase' }}>OUR CULTURE</h5>
                        <h2 style={{ fontSize: '3rem', fontWeight: '800', color: 'black' }}>Life at <span style={{ color: 'var(--primary-color)' }}>NIRA</span></h2>
                        <div style={{ width: '80px', height: '4px', background: 'var(--primary-color)', margin: '1.5rem auto' }}></div>
                    </div>
                </div>

                <div style={{ padding: '0 0' }}>
                    <AngledSlider items={lifeImages} speed={40} angle={15} />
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
