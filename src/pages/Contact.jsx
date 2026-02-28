import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import SendButton from '../components/SendButton';
import FAQ from '../components/FAQ';
import PageHero from '../components/PageHero';


const ContactContent = () => {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: '' // Anti-spam field
    });

    const [status, setStatus] = useState({
        loading: false,
        success: false,
        error: null
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    useEffect(() => {
        console.log('DEBUG: reCAPTCHA Key is:', import.meta.env.VITE_RECAPTCHA_SITE_KEY);
        if (!import.meta.env.VITE_RECAPTCHA_SITE_KEY) {
            console.error('CRITICAL: VITE_RECAPTCHA_SITE_KEY is missing from environment variables.');
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Anti-spam check
        if (formData.honeypot) {
            console.warn('Bot detected');
            return;
        }

        // Basic frontend validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ ...status, error: 'Please fill in all required fields.' });
            return;
        }

        setStatus({ loading: true, success: false, error: null });

        try {
            // 1. Generate reCAPTCHA Token
            if (!executeRecaptcha) {
                // Check if we can wait a bit or if it's a configuration issue
                const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
                if (!siteKey) {
                    throw new Error('reCAPTCHA configuration missing (Site Key). Please check your .env file.');
                }
                throw new Error('reCAPTCHA security service is still loading. Please wait a few seconds and try again.');
            }
            const recaptchaToken = await executeRecaptcha('contact_form_submit');

            // 2. Secure Email via Firebase Cloud Function (Production Ready)
            // Token is verified on the backend before the email is sent.
            const response = await fetch('https://us-central1-nira-55d6c.cloudfunctions.net/sendContactEmail', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject || 'NIRA Contact Form',
                    message: formData.message,
                    recaptchaToken: recaptchaToken
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to send message via secure server.');
            }

            setStatus({ loading: false, success: true, error: null });
            setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
            setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 5000);
        } catch (err) {
            console.error('Detailed Contact Form Error:', err);
            setStatus({
                loading: false,
                success: false,
                error: err.message || 'Service unavailable. Please check the browser console for details.'
            });
        }
    };

    return (
        <div className="page-wrapper">
            <PageHero
                path={['Home', 'Contact Us']}
                backgroundImage="images/hero/contact.jpeg"
            />

            <section className="section" style={{ background: 'white' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-2"
                        style={{ gap: '4rem' }}
                    >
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
                                border: '2px solid transparent',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                            }}
                        >
                            <h3 style={{ marginBottom: '1.5rem', color: 'black' }}>Send us a Message</h3>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {/* Honeypot field - hidden from users */}
                                <div style={{ display: 'none' }}>
                                    <input
                                        type="text"
                                        name="honeypot"
                                        value={formData.honeypot}
                                        onChange={handleChange}
                                        tabIndex="-1"
                                        autoComplete="off"
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Your Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Jagdish Babalsure"
                                        className="form-input"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="jagdishbabalsure@gmail.com"
                                        className="form-input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        placeholder="Project Inquiry"
                                        className="form-input"
                                        value={formData.subject}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'black' }}>Message *</label>
                                    <textarea
                                        name="message"
                                        rows="4"
                                        placeholder="How can we help you?"
                                        className="form-input"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <AnimatePresence>
                                    {status.error && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            style={{ color: '#dc2626', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                        >
                                            <AlertCircle size={18} />
                                            {status.error}
                                        </motion.div>
                                    )}

                                    {status.success && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            style={{ color: '#16a34a', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                        >
                                            <CheckCircle size={18} />
                                            Message sent successfully! We'll get back to you soon.
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <SendButton loading={status.loading} />
                            </form>
                        </motion.div>
                    </motion.div>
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
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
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
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                            transition={{ duration: 0.3, delay: 0.1 }}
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
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5, borderColor: 'var(--primary-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                            transition={{ duration: 0.3, delay: 0.2 }}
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

const Contact = () => (
    <GoogleReCaptchaProvider reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}>
        <ContactContent />
    </GoogleReCaptchaProvider>
);

export default Contact;
