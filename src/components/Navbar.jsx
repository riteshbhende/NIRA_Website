import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.svg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    // Initial Scroll Effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        {
            name: 'About Us',
            path: '#', // Prevents redirection
            submenu: [
                { name: 'Company', path: '/about/company' },
                { name: 'Clients', path: '/about/clients' },
                { name: 'Business Excellence', path: '/about/excellence' },
                { name: 'Certifications', path: '/about/certifications' },
                { name: 'Careers', path: '/careers' },
            ]
        },
        {
            name: 'Segments',
            path: '/segments/automotive',
            submenu: [
                { name: 'Automotive', path: '/segments/automotive' },
                { name: 'Agriculture & Turf Care', path: '/segments/agriculture' },
                { name: 'Commercial Vehicles', path: '/segments/commercial-vehicles' },
                { name: 'Construction Equipment', path: '/segments/construction' },
                { name: 'Infrastructure Project', path: '/segments/infrastructure-project' },
                { name: 'Defence', path: '/segments/defence' },
            ]
        },
        {
            name: 'Technology',
            path: '/technology/infrastructure',
            submenu: [
                { name: 'Infrastructure & Facilities', path: '/technology/infrastructure' },
            ]
        },
        { name: 'Products', path: '/products' },
        { name: 'Contact', path: '/contact' },
    ];

    // Dynamic Text Color Logic
    const [isOverLightSection, setIsOverLightSection] = useState(false);

    useEffect(() => {
        const handleIntersect = (entries) => {
            const isIntersectingLight = entries.some(entry => entry.isIntersecting);
            setIsOverLightSection(isIntersectingLight);
        };

        const observer = new IntersectionObserver(handleIntersect, {
            root: null,
            threshold: 0,
            rootMargin: "-20px 0px -95% 0px"
        });

        const lightSections = document.querySelectorAll('.section-light');
        lightSections.forEach(section => observer.observe(section));

        return () => observer.disconnect();
    }, [location.pathname]);

    const textColor = isOpen ? 'var(--text-dark)' : (isOverLightSection ? 'var(--text-dark)' : 'white');

    const handleMouseEnter = (name) => {
        if (window.innerWidth >= 1024) setActiveDropdown(name);
    };

    const handleMouseLeave = () => {
        if (window.innerWidth >= 1024) setActiveDropdown(null);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="navbar"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    backgroundColor: (scrolled || isOpen) ? 'white' : 'transparent',
                    backdropFilter: (scrolled || isOpen) ? 'blur(15px) saturate(180%)' : 'none',
                    height: 'var(--header-height)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: scrolled ? '0 8px 32px 0 rgba(31, 38, 135, 0.07)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
                    color: (scrolled || isOpen) ? '#111' : textColor
                }}
            >
                <div className="container" style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '100%',
                    padding: '0 1.5rem'
                }}>
                    {/* Logo */}
                    <Link to="/" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', zIndex: 1100 }}>
                        <img src={logo} alt="NIRA Industries" className="nav-logo" style={{ height: '50px', width: 'auto' }} />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="desktop-menu" style={{ display: 'none', gap: '2rem', alignItems: 'center', height: '100%' }}>
                        {links.map((link) => (
                            <div
                                key={link.name}
                                onMouseEnter={() => handleMouseEnter(link.name)}
                                onMouseLeave={handleMouseLeave}
                                style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
                            >
                                <NavLink
                                    to={link.path}
                                    onClick={(e) => {
                                        if (link.submenu) {
                                            e.preventDefault();
                                        }
                                    }}
                                    className={() => {
                                        const isSubActive = link.submenu?.some(sub => location.pathname === sub.path);
                                        const isExactActive = link.path === '/' ? location.pathname === '/' : location.pathname === link.path;
                                        return (isExactActive || isSubActive) ? 'nav-link active' : 'nav-link';
                                    }}
                                    style={{
                                        color: 'inherit',
                                        fontWeight: '500',
                                        fontFamily: 'var(--font-heading)',
                                        padding: '0.5rem 0',
                                        textDecoration: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    {link.name}
                                    {link.submenu && <ChevronDown size={14} style={{ transform: activeDropdown === link.name ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />}
                                </NavLink>

                                <AnimatePresence>
                                    {link.submenu && activeDropdown === link.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            transition={{ duration: 0.2 }}
                                            style={{
                                                position: 'absolute',
                                                top: '100%',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                backgroundColor: 'white',
                                                minWidth: '220px',
                                                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                                                borderRadius: '8px',
                                                padding: '1rem 0'
                                            }}
                                        >
                                            {link.submenu.map((sub) => (
                                                <Link
                                                    key={sub.name}
                                                    to={sub.path}
                                                    style={{
                                                        display: 'block',
                                                        padding: '0.75rem 1.5rem',
                                                        color: location.pathname === sub.path ? 'var(--primary-color)' : 'var(--text-dark)',
                                                        textDecoration: 'none',
                                                        fontSize: '0.85rem',
                                                        transition: '0.2s',
                                                        fontWeight: '500',
                                                        fontFamily: 'var(--font-heading)',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: '1px',
                                                        backgroundColor: location.pathname === sub.path ? 'rgba(255, 192, 61, 0.05)' : 'transparent'
                                                    }}
                                                    className="dropdown-item"
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', zIndex: 1101, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        {isOpen ? <X size={28} color="black" /> : <Menu size={28} color={(scrolled || isOverLightSection) ? 'black' : 'white'} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Sidebar - Moved outside of motion.nav to fix height constraint */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1999, backdropFilter: 'blur(5px)' }}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                right: 0,
                                width: '85%',
                                height: '100vh',
                                backgroundColor: 'white',
                                zIndex: 2000,
                                padding: '5rem 1.5rem 2.5rem',
                                overflowY: 'auto',
                                boxShadow: '-10px 0 40px rgba(0,0,0,0.2)'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    style={{ background: 'rgba(0,0,0,0.05)', border: 'none', borderRadius: '50%', padding: '10px', display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                                >
                                    <X size={20} color="black" />
                                </button>
                            </div>
                            {links.map((link) => (
                                <div key={link.name} style={{ marginBottom: '0.5rem', borderBottom: '1px solid #f5f5f5' }}>
                                    <div
                                        onClick={() => link.submenu ? setActiveDropdown(activeDropdown === link.name ? null : link.name) : (setIsOpen(false), navigate(link.path))}
                                        style={{
                                            fontSize: '1rem',
                                            fontWeight: '700',
                                            fontFamily: 'var(--font-heading)',
                                            color: location.pathname === link.path ? 'var(--primary-color)' : 'black',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '1.25rem 0.5rem',
                                            textTransform: 'uppercase',
                                            letterSpacing: '1px'
                                        }}
                                    >
                                        <span>{link.name}</span>
                                        {link.submenu && (
                                            <motion.div
                                                animate={{ rotate: activeDropdown === link.name ? 180 : 0 }}
                                            >
                                                <ChevronDown size={18} color="var(--primary-color)" />
                                            </motion.div>
                                        )}
                                    </div>
                                    <AnimatePresence>
                                        {link.submenu && activeDropdown === link.name && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', paddingLeft: '1rem', backgroundColor: '#fafafa', borderRadius: '8px', marginBottom: '1rem' }}
                                            >
                                                {link.submenu.map((sub) => (
                                                    <Link
                                                        key={sub.name}
                                                        to={sub.path}
                                                        onClick={() => setIsOpen(false)}
                                                        style={{
                                                            display: 'block',
                                                            padding: '1rem 0.5rem',
                                                            color: location.pathname === sub.path ? 'var(--primary-color)' : '#666',
                                                            textDecoration: 'none',
                                                            fontSize: '0.85rem',
                                                            fontWeight: '600',
                                                            fontFamily: 'var(--font-heading)',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '1px'
                                                        }}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <style>{`
                @media (min-width: 1025px) {
                    .desktop-menu { display: flex !important; }
                    .mobile-toggle { display: none !important; }
                }
                @media (max-width: 1024px) {
                    .desktop-menu { display: none !important; }
                    .mobile-toggle { 
                        display: flex !important; 
                        padding: 10px;
                        margin-right: -10px;
                    }
                    .nav-logo { height: 40px !important; }
                    .navbar .container {
                        padding: 0 1.5rem !important;
                    }
                }
                .dropdown-item:hover {
                    color: var(--primary-color) !important;
                }
                .nav-link.active {
                    color: var(--primary-color) !important;
                }
            `}</style>
        </>
    );
};

export default Navbar;

