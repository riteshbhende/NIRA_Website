import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
import SocialLinks from './SocialLinks';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#000', color: 'white', padding: '1.5rem 0 2rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>

                {/* Main Row with dividers */}
                <div style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center' }} className="footer-main-row">

                    {/* 1. Logo & Brand */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '0 3rem 0 0', flex: 1.2, minWidth: '350px' }} className="footer-col section-brand">
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                            <img src={logo} alt="NIRA Industries" style={{ height: '50px', width: 'auto' }} />
                        </Link>
                        <div style={{ textAlign: 'left' }}>
                            <h4 style={{ fontSize: '1.2rem', fontWeight: '900', marginBottom: '0.3rem', color: '#fff', letterSpacing: '1px', textTransform: 'uppercase' }}>NIRA INDUSTRIES</h4>
                            <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: '1.5', margin: 0 }}>
                                Nashik, Chakan & Moi Facilities,<br />
                                Maharashtra, India.
                            </p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="footer-v-divider" />

                    {/* 2. Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 3rem', flex: 1, minWidth: '250px', textAlign: 'center' }} className="footer-col section-contact">
                        <div style={{ fontSize: '0.9rem', color: '#bbb', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            <div>Tel: +91-9850466661</div>
                            <div>Email: info@niraind.com</div>
                            <div style={{ marginTop: '0.5rem' }}>
                                <span style={{ color: '#666', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.2rem' }}>Office Hours:</span>
                                8:30 AM to 6:00 PM IST
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="footer-v-divider" />

                    {/* 3. Copyright & Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 3rem', flex: 1, minWidth: '250px', textAlign: 'center' }} className="footer-col section-copyright">
                        <div style={{ fontSize: '0.85rem', color: '#888', lineHeight: '1.6' }}>
                            © {new Date().getFullYear()} by NIRA Industries<br />
                            Management. All Rights Reserved.<br />
                            <span style={{ fontSize: '0.8rem', color: '#555', marginTop: '0.5rem', display: 'block', fontStyle: 'italic' }}>Excellence through Precision</span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="footer-v-divider" />

                    {/* 4. Social Links */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 0 0 3rem', flex: 0.8, minWidth: '200px' }} className="footer-col section-social">
                        <SocialLinks />
                    </div>
                </div>
            </div>

            <style>{`
                .footer-v-divider {
                    width: 1px;
                    background-color: rgba(255,255,255,0.1);
                    flex-shrink: 0;
                }

                @media (max-width: 1200px) {
                    .footer-main-row {
                        flex-direction: column;
                        align-items: center;
                        gap: 3rem;
                    }
                    .footer-v-divider {
                        display: none;
                    }
                    .footer-col {
                        padding: 0 !important;
                        text-align: center !important;
                        justify-content: center !important;
                        min-width: unset !important;
                    }
                    .section-brand {
                        flex-direction: column !important;
                        gap: 1rem !important;
                    }
                    .section-brand div {
                        text-align: center !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
