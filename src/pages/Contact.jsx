import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import SendButton from '../components/SendButton';
import FAQ from '../components/FAQ';
import PageHero from '../components/PageHero';
import axios from 'axios';

const Contact = () => {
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Anti-spam check
        if (formData.honeypot) {
            console.warn('Bot detected');
            return;
        }

        // Basic frontend validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ loading: false, success: false, error: 'Please fill in all required fields.' });
            return;
        }
        const mailOptions = {
            from: "riteshbhende57@gmail.com",
            to: "jagdishbabalsure89@gmail.com",
            subject: "New Contact Form Message",
            text: formData.message
        };

        setStatus({ loading: true, success: false, error: null });

        try {
            // Send Email using Brevo API directly
            const response = await axios.post(
                'https://api.brevo.com/v3/smtp/email',
                {
                    sender: {
                        name: 'NIRA Website Form',
                        email: mailOptions.from
                    },
                    to: [
                        {
                            email: mailOptions.to,
                            name: 'Jagdish Babalsure'
                        }
                    ],
                    replyTo: {
                        email: formData.email,
                        name: formData.name
                    },
                    subject: mailOptions.subject,
                    htmlContent: `
                        <html>
                            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                                <div style="max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
                                    <h2 style="color: #FFB32F; margin-top: 0;">New Contact Request</h2>
                                    <p style="margin-bottom: 25px;">You have received a new message from your website contact form.</p>
                                    
                                    <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                                        <p style="margin: 5px 0;"><strong>From Name:</strong> ${formData.name}</p>
                                        <p style="margin: 5px 0;"><strong>From Email:</strong> ${formData.email}</p>
                                        <p style="margin: 5px 0;"><strong>Subject:</strong> ${mailOptions.subject}</p>
                                    </div>
                                    
                                    <div style="margin-bottom: 25px;">
                                        <h3 style="border-bottom: 1px solid #eee; padding-bottom: 5px;">Message Details:</h3>
                                        <p style="white-space: pre-wrap;">${mailOptions.text}</p>
                                    </div>
                                    
                                    <hr style="border: 0; border-top: 1px solid #eee;" />
                                    <p style="font-size: 12px; color: #888;">This email was sent via NIRA Industries website. You can reply directly to this email to contact the user.</p>
                                </div>
                            </body>
                        </html>
                    `
                },
                {
                    headers: {
                        'accept': 'application/json',
                        'api-key': import.meta.env.VITE_BREVO_API_KEY,
                        'x-sib-api-key': import.meta.env.VITE_BREVO_API_KEY,
                        'content-type': 'application/json'
                    }
                }
            );

            if (response.status === 201 || response.status === 200) {
                setStatus({ loading: false, success: true, error: null });
                setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
                setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 5000);
            } else {
                throw new Error('Failed to send message via Brevo.');
            }

        } catch (err) {
            console.error('Detailed Contact Form Error:', err);
            // Handle specific Brevo error messages
            const errorMsg = err.response?.data?.message || err.message || 'Service unavailable.';
            setStatus({
                loading: false,
                success: false,
                error: errorMsg === 'Key not found'
                    ? 'Brevo API Key error: Please use a v3 API Key (not SMTP key) from the Brevo dashboard.'
                    : errorMsg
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
                                        placeholder="Full Name"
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
                                        placeholder="email@example.com"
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
                                        placeholder="Subject"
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

export default Contact;
