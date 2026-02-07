
import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ShieldCheck, Settings, Factory, Calendar, Users, Truck } from 'lucide-react';


import LogoLoop from '../components/LogoLoop';
import { SiHonda, SiTesla, SiFord, SiBmw, SiToyota, SiVolkswagen } from 'react-icons/si';

const clientLogos = [
    { node: <SiTesla size={40} color="#E82127" />, title: "Tesla", href: "#" },
    { node: <SiFord size={40} color="#003478" />, title: "Ford", href: "#" },
    { node: <SiBmw size={40} color="#0066B1" />, title: "BMW", href: "#" },
    { node: <SiHonda size={40} color="#000000" />, title: "Honda", href: "#" },
    { node: <SiToyota size={40} color="#EB0A1E" />, title: "Toyota", href: "#" },
    { node: <SiVolkswagen size={40} color="#001E50" />, title: "Volkswagen", href: "#" },
];

const Counter = ({ from, to }) => {
    const count = useMotionValue(from);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView) {
            animate(count, to, { duration: 2, ease: "easeOut" });
        }
    }, [count, inView, to]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
};

const SectionWithVideoBackground = () => {
    const videoRef = useRef(null);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { amount: 0.3 }); // Trigger when 30% visible

    useEffect(() => {
        if (videoRef.current) {
            if (isInView) {
                videoRef.current.play().catch(error => console.log("Video play failed:", error));
            } else {
                videoRef.current.pause();
            }
        }
    }, [isInView]);

    return (
        <section id="key-facts" ref={containerRef} className="section" style={{ position: 'relative', overflow: 'hidden', color: 'white' }}>
            {/* Background Video */}
            <video
                ref={videoRef}
                loop
                muted
                playsInline
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: -2,
                    filter: 'brightness(0.4)' // Darken video for text readability
                }}
            >
                <source src="/videos/Home 2.mp4" type="video/mp4" />
            </video>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ color: 'white', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Our Key Facts</h2>
                </div>
                <div className="grid grid-4" style={{ textAlign: 'center' }}>
                    {[
                        { icon: Factory, value: 150, suffix: '+', title: 'Projects Delivered', sub: 'Automotive, Electrical & Industrial' },
                        { icon: Calendar, value: 6, suffix: '+', title: 'Years of Excellence', sub: 'Consistent quality since 2017' },
                        { icon: Users, value: 100, suffix: '+', title: 'Satisfied Clients', sub: 'Long-term manufacturing partnerships' },
                        { icon: Truck, value: 500, suffix: '+', title: 'On-Time Deliveries', sub: 'Efficient, reliable supply chain' }
                    ].map((stat, idx) => (
                        <motion.div
                            key={idx}
                            className="card"
                            whileHover={{ y: -10, borderColor: 'var(--accent-color)', backgroundColor: 'rgba(255,255,255,0.1)' }}
                            style={{
                                border: '1px solid rgba(255,255,255,0.2)',
                                background: 'rgba(0,0,0,0.4)', // Semi-transparent card background
                                backdropFilter: 'blur(5px)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '2rem',
                                borderRadius: '12px'
                            }}
                        >
                            <div style={{
                                background: 'rgba(255, 192, 61, 0.2)',
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                                color: 'var(--accent-color)'
                            }} className="icon-glow">
                                <stat.icon size={32} />
                            </div>
                            <div style={{ marginBottom: '0.5rem', color: 'white' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                                    <Counter from={0} to={stat.value} />{stat.suffix}
                                </span>
                            </div>
                            <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>{stat.title}</h4>
                            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>{stat.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                color: 'white'
            }}>
                {/* Background Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        zIndex: -2
                    }}
                >
                    <source src="/videos/Home 1.mp4" type="video/mp4" />
                </video>

                {/* Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0, 0, 0, 0.7)', // Slightly black effect for readability
                    zIndex: -1
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}
                    >
                        <h5 style={{ color: 'var(--accent-color)', letterSpacing: '6px', textTransform: 'uppercase', marginBottom: '1.5rem', fontWeight: 'bold' }}>
                            Welcome to Nira Industries
                        </h5>
                        <h1 style={{ fontSize: 'clamp(3.5rem, 6vw, 6rem)', marginBottom: '1.5rem', lineHeight: '1.1', fontWeight: '800' }}>
                            Delivering <span style={{ color: 'var(--accent-color)' }}>Excellence</span> in Manufacturing
                        </h1>
                        <p style={{ fontSize: '1.35rem', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem auto', fontWeight: '500', lineHeight: '1.6' }}>
                            World-class CNC wire bending, rod formation, and stamping solutions. Precision engineering for a rapidly evolving world.
                        </p>
                        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <Link to="/products">
                                <motion.button
                                    className="btn"
                                    initial="initial"
                                    whileHover="hover"
                                    variants={{
                                        initial: { backgroundColor: 'var(--primary-color)', color: 'black', border: '2px solid var(--primary-color)' },
                                        hover: { backgroundColor: 'rgba(255, 192, 61, 0)', color: 'var(--primary-color)', border: '2px solid var(--primary-color)' }
                                    }}
                                    transition={{ duration: 0.1, ease: "easeInOut" }}
                                    style={{
                                        padding: '1.2rem 2.5rem',
                                        fontSize: '1.1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        cursor: 'pointer',
                                        borderRadius: '8px'
                                    }}
                                >
                                    Explore Products
                                    <motion.span
                                        variants={{
                                            initial: { x: 0 },
                                            hover: { x: 5 }
                                        }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        style={{ display: 'flex', alignItems: 'center' }}
                                    >
                                        <ArrowRight size={20} />
                                    </motion.span>
                                </motion.button>
                            </Link>
                            <button className="btn btn-outline" style={{ borderColor: 'white', color: 'white', padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
                                Contact Us
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About / Stats Section */}
            <section className="section section-light" style={{ background: 'var(--light-bg)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ color: 'var(--primary-color)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.5rem', fontSize: '2.5rem' }}>About NIRA Industries</h2>
                    </div>
                    <div className="grid grid-2" style={{ alignItems: 'center' }}>
                        <div>
                            <h2 style={{ color: 'var(--primary-dark)', fontWeight: '800' }}>Leading Manufacturer In The World</h2>
                            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                Nira Industries is a leading manufacturer of precision CNC wire, rod, and tube components. Our capabilities include CNC wire and rod bending, straightening and cutting, stamping and pressing, tube and pipe bending, zig-zag spring manufacturing, end forming, and assembly welding.
                            </p>
                            <ul style={{ display: 'grid', gap: '1rem' }}>
                                {[
                                    'State-of-the-art CNC Technology',
                                    'ISO 9001:2015 Certified Processes',
                                    'Dual Plant Capacity (Pune & Nashik)',
                                    'Custom Prototyping & Design'
                                ].map(item => (
                                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: 'var(--text-heading)' }}>
                                        <CheckCircle size={20} color="var(--primary-color)" /> {item}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn btn-outline" style={{ marginTop: '2rem', color: 'black', borderColor: 'var(--primary-color)', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>Know More About Us</button>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <img
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"
                                alt="Factory Floor"
                                style={{ borderRadius: '8px', width: '100%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: '-20px',
                                left: '-20px',
                                background: 'var(--primary-color)',
                                color: 'white',
                                padding: '2rem',
                                borderRadius: '8px'
                            }}>
                                <div style={{ fontSize: '3rem', fontWeight: 'bold', lineHeight: '1' }}>7+</div>
                                <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>Years of Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Key Facts */}
            <SectionWithVideoBackground />

            {/* Products Preview */}
            <section className="section section-light" style={{
                background: 'white',
                color: 'var(--text-dark)'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h5 style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>WHAT WE DO</h5>
                        <h2 style={{ color: 'black' }}>Our Products</h2>
                        <p style={{ color: 'var(--text-dark)' }}>Precision-engineered components for automotive, industrial, and consumer applications.</p>
                    </div>

                    <div className="grid grid-3">
                        {[
                            { title: 'CNC Wire Bending', icon: Settings, desc: 'Complex 2D & 3D wire forms with high precision.' },
                            { title: 'Rod Bending', icon: ShieldCheck, desc: 'Heavy-duty rod bending and end forming capabilities.' },
                            { title: 'Stamping & Pressing', icon: Settings, desc: 'High-volume metal stamping and pressing components.' },
                            { title: 'Tube Bending', icon: ShieldCheck, desc: 'CNC Tube and Pipe bending for structural applications.' },
                            { title: 'Spring Assembly', icon: Settings, desc: 'Zig-zag springs and seat assembly welding.' },
                            { title: 'Custom Fabrication', icon: ShieldCheck, desc: 'Tailored solutions for specific client requirements.' },
                        ].map((product, idx) => (
                            <motion.div
                                key={idx}
                                className="card"
                                whileHover={{ y: -10, borderColor: 'var(--accent-color)' }}
                                style={{ border: '1px solid #e2e8f0' }}
                            >
                                <div style={{
                                    background: 'rgba(255, 192, 61, 0.1)',
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    color: 'var(--accent-color)'
                                }}>
                                    <product.icon size={32} />
                                </div>
                                <h3 style={{ color: 'var(--text-heading)' }}>{product.title}</h3>
                                <p style={{ color: 'var(--text-dark)' }}>{product.desc}</p>
                                <a href="#" style={{ color: 'var(--accent-color)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                                    View Details <ArrowRight size={16} />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link to="/products" className="btn" style={{ background: 'var(--primary-color)', color: 'black', fontWeight: 'bold' }}>
                            View All Products <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{
                background: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80') center/cover fixed no-repeat`
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ color: 'var(--primary-color)' }}>Client Testimonials</h2>
                    </div>
                    <div className="grid grid-2">
                        <div style={{ background: '#FFFBF0', padding: '2rem', borderRadius: '8px', border: '1px solid var(--primary-color)' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                "What truly stands out is their ability to adapt and innovate. In the manufacturing world, things are constantly changing, and Nira Industries has always been at the forefront of innovation."
                            </p>
                            <h4 style={{ marginBottom: '0', color: 'black' }}>Satish Sen</h4>
                            <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Plant Head, AutoCorp</span>
                        </div>
                        <div style={{ background: '#FFFBF0', padding: '2rem', borderRadius: '8px', border: '1px solid var(--primary-color)' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                "Reliable delivery times and exceptional quality control. We rely on Nira for our critical safety components."
                            </p>
                            <h4 style={{ marginBottom: '0', color: 'black' }}>Ankita Shah</h4>
                            <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Quality Assurance Manager</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Clients (LogoLoop) */}
            <section className="section section-light" style={{
                background: 'var(--light-bg)',
                overflow: 'hidden'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ color: 'var(--primary-dark)' }}>Our Clients</h2>
                    </div>
                    <div style={{ height: '100px', position: 'relative', overflow: 'hidden' }}>
                        <LogoLoop
                            logos={clientLogos}
                            speed={50}
                            direction="left"
                            logoHeight={50}
                            gap={60}
                            hoverSpeed={0}
                            scaleOnHover
                            fadeOut
                            fadeOutColor="#ffffff"
                            ariaLabel="Our Clients"
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section-light" style={{ textAlign: 'center', background: 'var(--primary-color)', color: 'black' }}>
                <div className="container">
                    <h2 style={{ color: 'black', marginBottom: '1rem' }}>Ready to partner with us?</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#1a1a1a', fontWeight: '500' }}>Contact us today for a quote or to discuss your manufacturing needs.</p>
                    <button className="btn" style={{ background: 'black', color: 'white', padding: '1rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', border: 'none' }}>
                        Get in Touch
                    </button>
                </div>
            </section>
        </>
    );
};

export default Home;
