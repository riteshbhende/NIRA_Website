
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import SocialLinks from './SocialLinks';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--text-heading)', color: 'white', paddingTop: '4rem', paddingBottom: '2rem' }}>
            <div className="container">
                <div className="grid grid-4" style={{ marginBottom: '3rem' }}>

                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                background: 'white',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary-color)',
                                fontWeight: 'bold'
                            }}>N</div>
                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>NIRA IND.</span>
                        </div>
                        <p style={{ color: 'white', fontSize: '0.9rem', opacity: 0.9 }}>
                            Delivering excellence in CNC wire bending, rod formation, and precision manufacturing since 2017.
                        </p>
                        <div style={{ marginTop: '1.5rem', marginLeft: '-10px' }}>
                            <SocialLinks />
                        </div>
                    </div>


                    <div>
                        <h3 style={{ color: 'white' }}>Quick Links</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about' },
                                { name: 'Products', path: '/products' },
                                { name: 'Clients', path: '/clients' },
                                { name: 'Career', path: '/career' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link to={item.path} className="footer-link">{item.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{ color: 'white' }}>Contact Us</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'white' }}>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Phone size={18} color="var(--primary-color)" />
                                <span>+91-9850466661</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Mail size={18} color="var(--primary-color)" />
                                <span>info@niraind.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Locations */}
                    <div>
                        <h3 style={{ color: 'white' }}>Locations</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'white', fontSize: '0.9rem' }}>
                            <div>
                                <strong style={{ color: 'var(--primary-color)' }}>Plant 1 (Pune):</strong><br />
                                Plot no-3, GAT no- 1434, Sonwane Wasti, Chikhali, Pune, MH 411062
                            </div>
                            <div>
                                <strong style={{ color: 'var(--primary-color)' }}>Plant 2 (Nashik):</strong><br />
                                Mahiravani-Gangapur Road, Nashik, MH 422213
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.2)',
                    paddingTop: '2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <span style={{ color: 'white', opacity: 0.8 }}>© {new Date().getFullYear()} Nira Industries. All rights reserved.</span>
                    {/* Socials moved to top left column as per common premium designs, or keep here? 
                        The SocialLinks component is quite large/tall with its tooltip behavior. 
                        It might fit better in the Brand column (left) than the thin bottom bar.
                        I placed it in the Brand column above. I will remove this bottom right div content.
                    */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
