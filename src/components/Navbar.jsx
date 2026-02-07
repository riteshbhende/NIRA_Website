
import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Check if we are on the home page for transparent effect
    const isHome = location.pathname === '/';

    // Initial Scroll Effect
    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Products', path: '/products' },
        { name: 'Clients', path: '/clients' },
        { name: 'Career', path: '/career' },
        { name: 'Contact', path: '/contact' },
    ];

    // Dynamic Text Color Logic
    const [isOverLightSection, setIsOverLightSection] = useState(false);

    useEffect(() => {
        const handleIntersect = (entries) => {
            // Check if ANY observed section is intersecting the top area
            const isIntersectingLight = entries.some(entry => entry.isIntersecting);
            setIsOverLightSection(isIntersectingLight);
        };

        const observer = new IntersectionObserver(handleIntersect, {
            root: null,
            threshold: 0,
            rootMargin: "-20px 0px -95% 0px" // Detect only the top strip where navbar is
        });

        const lightSections = document.querySelectorAll('.section-light');
        lightSections.forEach(section => observer.observe(section));

        return () => observer.disconnect();
    }, [location.pathname]); // Re-run on route change

    const navbarBg = 'transparent'; // Always transparent as requested
    // If over light section, use dark text. Else (over dark section/hero), use white text.
    const textColor = isOverLightSection ? 'var(--text-dark)' : 'white';
    const logoColor = 'var(--primary-color)';
    const shadow = 'none'; // No shadow for cleaner look
    const border = 'none';

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="navbar"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                backgroundColor: navbarBg,
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: border,
                height: 'var(--header-height)',
                boxShadow: shadow,
                transition: 'all 0.3s ease'
            }}
        >
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '100%'
            }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        style={{
                            width: '40px',
                            height: '40px',
                            background: 'var(--primary-color)',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'black',
                            fontWeight: 'bold',
                            fontSize: '1.2rem'
                        }}
                    >
                        N
                    </motion.div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: logoColor, fontFamily: 'var(--font-heading)' }}>
                        NIRA IND.
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'none', gap: '2rem', alignItems: 'center' }}>
                    {links.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            style={({ isActive }) => ({
                                color: isActive ? 'var(--accent-color)' : textColor,
                                fontWeight: '500',
                                position: 'relative',
                                padding: '0.5rem 0',
                                textDecoration: 'none'
                            })}
                        >
                            {({ isActive }) => (
                                <motion.div
                                    style={{ position: 'relative', display: 'inline-block' }}
                                >
                                    <span style={{ position: 'relative', zIndex: 1 }}>{link.name}</span>

                                    {/* Active Underline */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="underline"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            style={{
                                                position: 'absolute',
                                                bottom: '-4px',
                                                left: 0,
                                                right: 0,
                                                height: '2px',
                                                background: 'var(--accent-color)',
                                                borderRadius: '2px',
                                                zIndex: 0
                                            }}
                                        />
                                    )}

                                    {/* Hover Underline (for non-active items) */}
                                    {!isActive && (
                                        <motion.div
                                            initial={{ scaleX: 0, opacity: 0 }}
                                            whileHover={{ scaleX: 1, opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                            style={{
                                                position: 'absolute',
                                                bottom: '-4px',
                                                left: 0,
                                                right: 0,
                                                height: '2px',
                                                background: 'var(--accent-color)',
                                                borderRadius: '2px',
                                                zIndex: 0,
                                                originX: 0.5
                                            }}
                                        />
                                    )}
                                </motion.div>
                            )}
                        </NavLink>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="mobile-toggle" style={{ display: 'block' }}>
                    {/* We will handle media queries via CSS mostly, but for inline styles we cheat a bit or use a css file for this component */}
                    <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        {isOpen ? <X size={24} color={isOverLightSection ? 'black' : 'white'} /> : <Menu size={24} color={isOverLightSection ? 'black' : 'white'} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, y: -20 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        style={{
                            background: 'white',
                            borderBottom: '1px solid #e2e8f0',
                            overflow: 'hidden',
                            position: 'absolute',
                            top: 'var(--header-height)',
                            left: 0,
                            right: 0,
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                    >
                        <div className="container" style={{ padding: '1rem' }}>
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    style={{
                                        display: 'block',
                                        padding: '1rem 0',
                                        fontSize: '1.1rem',
                                        color: 'var(--text-dark)',
                                        borderBottom: '1px solid #f1f5f9'
                                    }}
                                >
                                    <motion.div whileHover={{ x: 10, color: 'var(--primary-color)' }}>
                                        {link.name}
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 769px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
        </motion.nav >
    );
};

export default Navbar;
