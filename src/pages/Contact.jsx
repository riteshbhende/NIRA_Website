import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import SendButton from '../components/SendButton';
import FAQ from '../components/FAQ';
import PageHero from '../components/PageHero';

const Contact = () => {
    return (
        <div className="page-wrapper">
            <PageHero
                path={['Home', 'Contact Us']}
                backgroundImage="images/hero/contact.jpeg"
            />

            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ gap: '4rem' }}>
                        {/* Contact Info */}
                        <div>
                            <h2 style={{ marginBottom: '2rem', color: 'black' }}>Get In Touch</h2>
                            <p style={{ marginBottom: '2rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
                                Have a project in mind? We'd love to hear from you. Fill out the form or reach out to us directly via phone or email.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ background: 'var(--light-bg)', padding: '1rem', borderRadius: '8px', height: 'fit-content' }}>
                                        <Phone size={24} color="var(--primary-color)" />
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: '0.5rem', color: 'black' }}>Phone</h4>
                                        <p style={{ color: 'var(--text-dark)' }}>+91-9850466661</p>
                                        <p style={{ color: 'var(--text-dark)' }}>+91-1234567890</p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ background: 'var(--light-bg)', padding: '1rem', borderRadius: '8px', height: 'fit-content' }}>
                                        <Mail size={24} color="var(--primary-color)" />
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: '0.5rem', color: 'black' }}>Email</h4>
                                        <p style={{ color: 'var(--text-dark)' }}>info@niraind.com</p>
                                        <p style={{ color: 'var(--text-dark)' }}>sales@niraind.com</p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ background: 'var(--light-bg)', padding: '1rem', borderRadius: '8px', height: 'fit-content' }}>
                                        <MapPin size={24} color="var(--primary-color)" />
                                    </div>
                                    <div>
                                        <h4 style={{ marginBottom: '0.5rem', color: 'black' }}>Plant 1</h4>
                                        <p style={{ color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
                                            Plot no-3, GAT no- 1434, Sonwane Wasti, Chikhali, Pune, MH 411062
                                        </p>
                                        <h4 style={{ marginBottom: '0.5rem', marginTop: '1rem', color: 'black' }}>Plant 2</h4>
                                        <p style={{ color: 'var(--text-dark)', marginBottom: '0.5rem' }}>
                                            Mahiravani-Gangapur Road, Nashik, MH 422213
                                        </p>
                                        <h4 style={{ marginBottom: '0.5rem', marginTop: '1rem', color: 'black' }}>Plant 3</h4>
                                        <p style={{ color: 'var(--text-dark)' }}>
                                            Gat No. 616, Moi, Tal – Khed, Dist – Pune – 410501
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <motion.div
                            whileHover={{ borderColor: 'var(--primary-color)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'var(--light-bg)',
                                padding: '3rem',
                                borderRadius: '12px',
                                border: '2px solid transparent', // Invisible border initially to prevent layout shift
                                boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                            }}
                        >
                            <h3 style={{ marginBottom: '1.5rem', color: 'black' }}>Send us a Message</h3>
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Your Name</label>
                                    <input type="text" placeholder="Jagdish Babalsure" className="form-input" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Email Address</label>
                                    <input type="email" placeholder="jagdishbabalsure@gmail.com" className="form-input" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Subject</label>
                                    <input type="text" placeholder="Project Inquiry" className="form-input" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Message</label>
                                    <textarea rows="4" placeholder="How can we help you?" className="form-input"></textarea>
                                </div>
                                <SendButton />
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQ />

            {/* Plant Locations Maps */}
            <section className="section" style={{ background: 'var(--light-bg)', paddingBottom: '5rem' }}>
                <div className="container">
                    <div className="grid grid-3" style={{ gap: '2rem' }}>
                        {/* Pune Plant Map */}
                        <motion.div
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '16px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                border: '2px solid transparent'
                            }}
                        >
                            <div style={{ background: 'var(--primary-color)', padding: '1rem', borderRadius: '12px 12px 0 0', textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ margin: 0, color: 'black' }}>Plant 1 Pune</h3>
                            </div>
                            <div style={{ width: '100%', height: '300px', borderRadius: '12px', overflow: 'hidden' }}>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    id="gmap_canvas_pune"
                                    src="https://maps.google.com/maps?q=18%C2%B041'09.7%22N+73%C2%B047'42.3%22E&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight="0"
                                    marginWidth="0"
                                    title="Pune Plant Map"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Nashik Plant Map */}
                        <motion.div
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '16px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                border: '2px solid transparent'
                            }}
                        >
                            <div style={{ background: 'var(--primary-color)', padding: '1rem', borderRadius: '12px 12px 0 0', textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ margin: 0, color: 'black' }}>Plant 2 Nashik</h3>
                            </div>
                            <div style={{ width: '100%', height: '300px', borderRadius: '12px', overflow: 'hidden' }}>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    id="gmap_canvas_nashik"
                                    src="https://maps.google.com/maps?q=19%C2%B059'43.5%22N+73%C2%B041'15.4%22E&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight="0"
                                    marginWidth="0"
                                    title="Nashik Plant Map"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Plant 3 Moi Map */}
                        <motion.div
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '16px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                border: '2px solid transparent'
                            }}
                        >
                            <div style={{ background: 'var(--primary-color)', padding: '1rem', borderRadius: '12px 12px 0 0', textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ margin: 0, color: 'black' }}>Plant 3 Moi</h3>
                            </div>
                            <div style={{ width: '100%', height: '300px', borderRadius: '12px', overflow: 'hidden' }}>
                                <iframe
                                    width="100%"
                                    height="300px"
                                    id="gmap_canvas_moi"
                                    src="https://maps.google.com/maps?q=18.712582,73.819694&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight="0"
                                    marginWidth="0"
                                    title="Moi Plant Map"
                                ></iframe>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section >
        </div >
    );
};

export default Contact;
