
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
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -2,
                }}
            >
                <video
                    ref={videoRef}
                    loop
                    muted
                    playsInline
                    poster="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"
                    onLoadedData={() => {
                        if (videoRef.current) {
                            videoRef.current.style.opacity = 1;
                        }
                    }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.4)', // Darken video for text readability
                        opacity: 0, // Start hidden, fade in on load
                        transition: 'opacity 1s ease-in-out'
                    }}
                >
                    <source src="/videos/Home 2.webm" type="video/webm" />
                </video>
            </motion.div>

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
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -2,
                    background: `url('https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80') center/cover no-repeat` // Poster fallback
                }}>
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80"
                        onLoadedData={(e) => e.target.style.opacity = 1}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            opacity: 0, // Start hidden
                            transition: 'opacity 1s ease-in-out'
                        }}
                    >
                        <source src="/videos/Home 1.webm" type="video/webm" />
                    </video>
                </div>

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
                            {
                                title: 'CNC Wire Bending',
                                image: '/images/CNC_wires.png',
                                desc: 'Complex 2D & 3D wire forms with high precision.'
                            },
                            {
                                title: 'Rod Bending',
                                image: '/images/CNC_road_assembly.jpg.jpeg',
                                desc: 'Heavy-duty rod bending and end forming capabilities.'
                            },
                            {
                                title: 'Stamping & Pressing',
                                image: '/images/stamping.png',
                                desc: 'High-volume metal stamping and pressing components.'
                            },
                            {
                                title: 'Tube Bending',
                                image: '/images/foam_wire_final.jpg.jpeg',
                                desc: 'CNC Tube and Pipe bending for structural applications.'
                            },
                            {
                                title: 'Spring Assembly',
                                image: '/images/product-zigzag.jpg.jpeg',
                                desc: 'Zig-zag springs and seat assembly welding.'
                            },
                            {
                                title: 'Custom Fabrication',
                                image: '/images/Custom_bent.jpg.jpeg',
                                desc: 'Tailored solutions for specific client requirements.'
                            },
                        ].map((product, idx) => (
                            <motion.div
                                key={idx}
                                className="product-card"
                                initial="rest"
                                whileHover="hover"
                                animate="rest"
                                style={{
                                    position: 'relative',
                                    height: '350px',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)',
                                    cursor: 'pointer'
                                }}
                            >
                                {/* Background Image with Zoom Effect */}
                                <motion.div
                                    style={{
                                        width: '100%',
                                        height: '100%'
                                    }}
                                    variants={{
                                        rest: { scale: 1 },
                                        hover: { scale: 1.1 }
                                    }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </motion.div>

                                {/* Default Title Overlay (Visible initially) */}
                                <motion.div
                                    variants={{
                                        rest: { opacity: 1, y: 0 },
                                        hover: { opacity: 0, y: 20 }
                                    }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        padding: '1.5rem',
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                                        zIndex: 1
                                    }}
                                >
                                    <h3 style={{ margin: 0, color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>{product.title}</h3>
                                </motion.div>

                                {/* Hover Overlay with Details (The "Shadow Effect") */}
                                <motion.div
                                    variants={{
                                        rest: { opacity: 0 },
                                        hover: { opacity: 1 }
                                    }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'rgba(0, 0, 0, 0.75)', // Strong shadow overlay
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center', // Center content vertically
                                        alignItems: 'center',
                                        textAlign: 'center',
                                        padding: '2rem',
                                        zIndex: 2
                                    }}
                                >
                                    <motion.h3
                                        variants={{
                                            rest: { y: 20, opacity: 0 },
                                            hover: { y: 0, opacity: 1 }
                                        }}
                                        transition={{ duration: 0.4, delay: 0.1 }}
                                        style={{ color: 'var(--primary-color)', marginBottom: '1rem', fontSize: '1.8rem', fontWeight: 'bold' }}
                                    >
                                        {product.title}
                                    </motion.h3>
                                    <motion.p
                                        variants={{
                                            rest: { y: 20, opacity: 0 },
                                            hover: { y: 0, opacity: 1 }
                                        }}
                                        transition={{ duration: 0.4, delay: 0.2 }}
                                        style={{ color: 'white', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6' }}
                                    >
                                        {product.desc}
                                    </motion.p>

                                </motion.div>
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
                        <motion.div
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.2)', scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                            style={{ background: '#FFFBF0', padding: '2rem', borderRadius: '8px', border: '1px solid var(--primary-color)', cursor: 'pointer' }}
                        >
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                "What truly stands out is their ability to adapt and innovate. In the manufacturing world, things are constantly changing, and Nira Industries has always been at the forefront of innovation."
                            </p>
                            <h4 style={{ marginBottom: '0', color: 'black' }}>Satish Sen</h4>
                            <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Plant Head, AutoCorp</span>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.2)', scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                            style={{ background: '#FFFBF0', padding: '2rem', borderRadius: '8px', border: '1px solid var(--primary-color)', cursor: 'pointer' }}
                        >
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
                                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                            </div>
                            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                                "Reliable delivery times and exceptional quality control. We rely on Nira for our critical safety components."
                            </p>
                            <h4 style={{ marginBottom: '0', color: 'black' }}>Ankita Shah</h4>
                            <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Quality Assurance Manager</span>
                        </motion.div>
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
            <section className="section" style={{
                textAlign: 'center',
                background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80') center/cover fixed no-repeat`,
                color: 'white',
                padding: '6rem 0'
            }}>
                <div className="container">
                    <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', fontSize: '2.5rem', fontWeight: 'bold' }}>Ready to partner with us?</h2>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                        Contact us today for a quote or to discuss your specific manufacturing requirements.
                    </p>
                    <Link to="/contact" style={{ textDecoration: 'none' }}>
                        <motion.div
                            className="btn"
                            whileHover={{ scale: 1.05, backgroundColor: 'var(--primary-color)', color: 'black' }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ backgroundColor: 'transparent', color: 'var(--primary-color)', border: '2px solid var(--primary-color)' }}
                            transition={{ duration: 0.2 }}
                            style={{
                                padding: '1rem 3rem',
                                fontSize: '1.2rem',
                                fontWeight: 'bold',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                display: 'inline-block'
                            }}
                        >
                            Get in Touch
                        </motion.div>
                    </Link>
                </div>
            </section>
        </>
    );
};

export default Home;
