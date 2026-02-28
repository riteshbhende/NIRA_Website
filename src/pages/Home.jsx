
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ShieldCheck, Settings, Factory, Calendar, Users, Truck, Eye, Target, Play, Loader2 } from 'lucide-react';
import { db } from '../config/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';


import LogoLoop from '../components/LogoLoop';
import ThreeDImageCarousel from '../components/ThreeDImageCarousel';
import { SiHonda, SiTesla, SiFord, SiBmw, SiToyota, SiVolkswagen } from 'react-icons/si';

const clientLogos = [
    { node: <SiTesla size={60} color="#E82127" />, title: "Tesla", href: "#" },
    { node: <SiFord size={60} color="#003478" />, title: "Ford", href: "#" },
    { node: <SiBmw size={60} color="#0066B1" />, title: "BMW", href: "#" },
    { node: <SiHonda size={60} color="#000000" />, title: "Honda", href: "#" },
    { node: <SiToyota size={60} color="#EB0A1E" />, title: "Toyota", href: "#" },
    { node: <SiVolkswagen size={60} color="#001E50" />, title: "Volkswagen", href: "#" },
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

const TypingText = ({ texts }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // Typing speed logic
    useEffect(() => {
        if (subIndex === texts[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 2000);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % texts.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 75 : 150);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, texts]);

    // Blinking cursor
    useEffect(() => {
        const timeout2 = setTimeout(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    return (
        <span style={{
            color: 'var(--accent-color)',
            fontWeight: '700',
            display: 'inline-grid',
            textAlign: 'left',
            verticalAlign: 'bottom'
        }}>
            {/* Hidden shell to reserve the max width */}
            <span style={{ gridArea: '1/1', visibility: 'hidden', whiteSpace: 'nowrap' }}>
                {texts.reduce((a, b) => a.length > b.length ? a : b)}
            </span>
            {/* Visible typing text */}
            <span style={{ gridArea: '1/1', whiteSpace: 'nowrap' }}>
                {`${texts[index].substring(0, subIndex)}`}
                <span style={{ opacity: blink ? 1 : 0, color: 'var(--accent-color)' }}>|</span>
            </span>
        </span>
    );
};

const HeaderReveal = ({ text, color = '#111', fontWeight = '300' }) => {
    const words = text.split(" ");
    return (
        <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', fontWeight: fontWeight, letterSpacing: '0.15em', marginBottom: '2rem', textTransform: 'uppercase', color: color }}>
            {words.map((word, i) => (
                <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
                    <motion.span
                        initial={{ y: "100%" }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: [0.2, 0.65, 0.3, 0.9] }}
                        style={{ display: 'inline-block' }}
                    >
                        {word === "NIRA" || word === "INDUSTRIES" || word === "DIVERSE" || word === "GREEN" || word === "TECH" || word === "PEOPLE" || word === "PARTNERS" ? (
                            <span style={{ color: 'var(--primary-color)', fontWeight: '800', marginLeft: i === 0 ? 0 : '0.4em' }}>{word}</span>
                        ) : (
                            <span style={{ marginLeft: i === 0 ? 0 : '0.4em' }}>{word}</span>
                        )}
                    </motion.span>
                </span>
            ))}
        </h2>
    );
};

const SectionWithVideoBackground = () => {
    const videoRef = useRef(null);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { amount: 0.3 });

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
                    <h2 style={{ color: 'white', fontWeight: '700', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Our Key Facts</h2>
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
                                <span style={{ fontSize: '2.5rem', fontWeight: '700' }}>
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
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClients = async () => {
            const CACHE_KEY = 'nira_clients_data';
            const CACHE_TIME_KEY = 'nira_clients_timestamp';
            const EXPIRATION_MS = 10 * 60 * 1000; // 10 minutes

            try {
                // 1. Check Local Storage Cache
                const cachedData = localStorage.getItem(CACHE_KEY);
                const cachedTime = localStorage.getItem(CACHE_TIME_KEY);
                const now = Date.now();

                if (cachedData && cachedTime && (now - parseInt(cachedTime) < EXPIRATION_MS)) {
                    console.log("Using cached clients data");
                    setClients(JSON.parse(cachedData));
                    setLoading(false);
                    return;
                }

                // 2. Fetch from Firebase if cache is empty or expired
                console.log("Fetching clients from Firebase...");
                const clientsRef = collection(db, 'clients');
                const q = query(clientsRef, orderBy('createdAt', 'desc'), limit(6));
                const querySnapshot = await getDocs(q);

                const fetchedClients = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setClients(fetchedClients);

                // 3. Update Cache
                localStorage.setItem(CACHE_KEY, JSON.stringify(fetchedClients));
                localStorage.setItem(CACHE_TIME_KEY, now.toString());

            } catch (err) {
                console.error("Error fetching clients:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchClients();
    }, []);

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
                        <h1 style={{ fontSize: 'clamp(2rem, 8vw, 5.5rem)', marginTop: '3rem', marginBottom: '2rem', lineHeight: '1.2', fontWeight: '300', height: 'auto', minHeight: '1.2em' }}>
                            Delivering <TypingText texts={["Excellence", "Precision", "Innovation", "Quality"]} /> <br className="mobile-hide" /> in Manufacturing
                        </h1>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }} className="hero-btns">
                            <Link to="/products">
                                <motion.button
                                    className="btn hero-btn-primary"
                                    initial="initial"
                                    whileHover="hover"
                                    variants={{
                                        initial: {
                                            backgroundColor: 'var(--primary-color)',
                                            color: 'black',
                                            border: '2px solid var(--primary-color)',
                                            boxShadow: '0 0 0 rgba(255, 192, 61, 0)'
                                        },
                                        hover: {
                                            backgroundColor: 'rgba(255, 192, 61, 0)',
                                            color: 'var(--primary-color)',
                                            border: '2px solid var(--primary-color)',
                                            boxShadow: '0 0 20px rgba(255, 192, 61, 0.4)',
                                            scale: 1.05
                                        }
                                    }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    style={{
                                        padding: '0.8rem 2rem',
                                        fontSize: '1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        cursor: 'pointer',
                                        borderRadius: '8px',
                                        fontWeight: '700',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                >
                                    {/* Shine Overlay */}
                                    <motion.div
                                        variants={{
                                            initial: { left: '-100%' },
                                            hover: { left: '100%' }
                                        }}
                                        transition={{ duration: 0.6, ease: "easeInOut" }}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            width: '50%',
                                            height: '100%',
                                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                                            transform: 'skewX(-25deg)',
                                            zIndex: 1
                                        }}
                                    />

                                    <span style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        Explore Products
                                        <motion.span
                                            variants={{
                                                initial: { x: 0 },
                                                hover: { x: 5 }
                                            }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <ArrowRight size={20} />
                                        </motion.span>
                                    </span>
                                </motion.button>
                            </Link>
                            <Link to="/contact">
                                <motion.button
                                    className="btn hero-btn-outline"
                                    initial="initial"
                                    whileHover="hover"
                                    variants={{
                                        initial: {
                                            borderColor: 'rgba(255, 255, 255, 0.5)',
                                            color: 'white',
                                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                            backdropFilter: 'blur(5px)'
                                        },
                                        hover: {
                                            borderColor: 'var(--primary-color)',
                                            color: 'var(--primary-color)',
                                            backgroundColor: 'rgba(255, 192, 61, 0.1)',
                                            scale: 1.02
                                        }
                                    }}
                                    transition={{ duration: 0.2 }}
                                    style={{
                                        padding: '0.8rem 2rem',
                                        fontSize: '1rem',
                                        cursor: 'pointer',
                                        borderRadius: '8px',
                                        border: '2px solid',
                                        fontWeight: '500'
                                    }}
                                >
                                    Contact Us
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About Teaser Section */}
            <section className="section section-light" style={{ background: '#ffffff' }}>
                <div className="container">
                    <div className="grid grid-2" style={{ alignItems: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h5 style={{ color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '1.2rem', fontSize: '0.8rem' }}>SINCE 2017</h5>
                            <HeaderReveal text="WE ARE NIRA INDUSTRIES" />
                            <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                                NIRA Industries is a progressive, technology-driven engineering and manufacturing company specializing in precision sheet metal and wire-formed components, serving automotive and non-automotive industries since 2017.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.8', marginBottom: '3rem' }}>
                                At NIRA Industries, we are committed to delivering reliable, high-quality engineering solutions designed to meet the evolving demands of modern industries.
                            </p>
                            <Link to="/about">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    className="btn btn-outline"
                                    style={{
                                        borderColor: 'var(--primary-color)',
                                        color: 'black',
                                        padding: 'clamp(0.7rem, 2vw, 1rem) clamp(1.5rem, 4vw, 2.5rem)',
                                        fontWeight: '700',
                                        borderRadius: '50px',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    KNOW MORE ABOUT US
                                </motion.button>
                            </Link>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}
                        >
                            <img
                                src="/images/hero/Home_About.jpg"
                                alt="NIRA Manufacturing Facility"
                                style={{ width: '100%', display: 'block' }}
                            />
                            {/* Inner Shadow / Vignette Effect on the image */}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                boxShadow: 'inset 0 0 200px rgba(0,0,0,0.8)',
                                pointerEvents: 'none'
                            }} />
                        </motion.div>
                    </div>
                </div>
            </section>
            <SectionWithVideoBackground />

            {/* Diverse Sectors Section */}
            <section className="section" style={{ background: '#f8f8f8', padding: '8rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <HeaderReveal text="WE ARE DIVERSE" color="#666" fontWeight="800" />
                    </div>

                    <div className="grid grid-3" style={{ gap: '4rem 2.5rem' }}>
                        {[
                            { title: 'AUTOMOTIVE SECTOR', src: '/images/segments/AUTOMATIVE.avif' },
                            { title: 'AGRICULTURE & TURF CARE', src: '/images/segments/AGRICULTURE & TURF CARE.jpg.jpeg' },
                            { title: 'COMMERCIAL VEHICLES', src: '/images/segments/commercial vehical.png' },
                            { title: 'CONSTRUCTION EQUIPMENT', src: '/images/segments/CONSTRUCTION EQUIPMENT.jpeg' },
                            { title: 'MATERIAL HANDLING', src: '/images/segments/Material_handling.jpeg' },
                            { title: 'DEFENCE SECTOR', src: '/images/segments/Defence sector.jpeg' }
                        ].map((sector, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                style={{ textAlign: 'center' }}
                            >
                                <div style={{
                                    overflow: 'hidden',
                                    borderRadius: '4px',
                                    marginBottom: '1.5rem',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                                    aspectRatio: '4/3'
                                }}>
                                    <motion.img
                                        whileHover={{ scale: 1.15 }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                        src={sector.src}
                                        alt={sector.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <h4 style={{
                                    fontSize: '0.85rem',
                                    fontWeight: '700',
                                    color: '#444',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase'
                                }}>
                                    {sector.title}
                                </h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* We Are Green Section */}
            <section style={{
                position: 'relative',
                height: '75vh',
                maxHeight: '700px',
                minHeight: '500px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center'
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
                        zIndex: 0
                    }}
                >
                    <source src="/videos/Green Energy .mp4" type="video/mp4" />
                </video>

                {/* Overlay with Pattern */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0, 0, 0, 0.65)',
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '20px 20px', // Grid/dotted pattern
                    zIndex: 1
                }}></div>

                {/* Content */}
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mobile-text-center"
                        style={{ padding: '2rem 0' }}
                    >
                        <HeaderReveal text="WE ARE GREEN" color="#fff" fontWeight="800" />

                        <p className="green-para" style={{
                            fontSize: '1.2rem',
                            lineHeight: '1.8',
                            marginBottom: '3rem',
                            fontWeight: '400',
                            color: '#fff',
                            textAlign: 'justify'
                        }}>
                            At NIRA Industries, sustainability is integral to our manufacturing operations as we integrate cleaner and diversified energy sources to support responsible industrial growth. We actively adopt renewable energy and sustainable practices to reduce our carbon footprint and environmental impact. Through continuous improvement and efficient resource utilization, we remain committed to creating long-term value for our customers, communities, and future generations.
                        </p>

                        <Link to="/about/excellence">
                            <motion.button
                                initial="initial"
                                whileHover="hover"
                                whileTap="tap"
                                variants={{
                                    initial: {
                                        borderColor: 'rgba(255, 255, 255, 0.5)',
                                        color: 'white',
                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        backdropFilter: 'blur(10px)'
                                    },
                                    hover: {
                                        borderColor: 'var(--primary-color)',
                                        color: 'var(--primary-color)',
                                        backgroundColor: 'rgba(255, 192, 61, 0.1)',
                                        scale: 1.05
                                    },
                                    tap: { scale: 0.95 }
                                }}
                                transition={{ duration: 0.2 }}
                                style={{
                                    padding: '0.8rem 2rem',
                                    fontSize: '0.95rem',
                                    fontWeight: '700',
                                    border: '2px solid',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                                }}
                            >
                                Learn More
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>


            {/* Products Preview */}
            <section className="section section-light" style={{
                position: 'relative',
                background: 'white',
                color: 'var(--text-dark)'
            }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <h5 style={{ color: 'var(--primary-color)', fontWeight: '700' }}>WHAT WE DO</h5>
                        <h2 style={{ color: 'black' }}>Our Products</h2>
                        <p style={{ color: 'var(--text-dark)' }}>Precision-engineered components for automotive, industrial, and consumer applications.</p>
                    </motion.div>

                    <div style={{ padding: '2rem 0' }}>
                        <ThreeDImageCarousel
                            slides={[
                                { id: 1, src: '/images/Products/CNC_wires.png', href: '/products', title: 'CNC Wire Bending' },
                                { id: 2, src: '/images/Products/CNC_road_assembly.jpg.jpeg', href: '/products', title: 'Rod Bending' },
                                { id: 3, src: '/images/Products/stamping.png', href: '/products', title: 'Stamping & Pressing' },
                                { id: 4, src: '/images/Products/foam_wire_final.jpg.jpeg', href: '/products', title: 'Tube Bending' },
                                { id: 5, src: '/images/Products/product-zigzag.jpg.jpeg', href: '/products', title: 'Spring Assembly' },
                                { id: 6, src: '/images/Products/Custom_bent.jpg.jpeg', href: '/products', title: 'Custom Fabrication' },
                            ]}
                            autoplay={true}
                            delay={3}
                            itemCount={5}
                        />
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                        <Link to="/products" style={{ textDecoration: 'none' }}>
                            <motion.button
                                className="btn"
                                whileHover={{ scale: 1.05 }}
                                style={{ background: 'var(--primary-color)', color: 'black', fontWeight: '700', padding: '1rem 3rem', borderRadius: '50px', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                VIEW ALL PRODUCTS <ArrowRight size={20} />
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Know Our People Section */}
            <section className="section section-dark" style={{
                position: 'relative',
                backgroundImage: 'url("/images/hero/team-bg.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                overflow: 'hidden'
            }}>
                <div className="container" style={{ position: 'relative' }}>
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: '0' }}>
                        {/* Image Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            style={{
                                borderRadius: '8px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                zIndex: 1
                            }} className="mobile-hide"
                        >
                            <img
                                src="/images/team/our_people.avif"
                                alt="Our People"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>

                        {/* Content Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="mobile-overlap-reset desktop-white-card"
                            style={{
                                padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 5rem)',
                                marginLeft: '-10%', // Overlap effect
                                zIndex: 2,
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '2.5rem'
                            }}
                        >
                            {/* Theme Graphic */}
                            <div style={{ flexShrink: 0, width: '60px', marginTop: '5px' }} className="mobile-hide">
                                <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 0 L20 0 L60 40 L60 60 L20 20 L0 20 Z" fill="var(--primary-color)" />
                                    <path d="M0 30 L20 30 L60 70 L60 90 L20 50 L0 50 Z" fill="var(--primary-color)" />
                                </svg>
                            </div>


                            <div>
                                <HeaderReveal text="KNOW OUR PEOPLE" color="#333" fontWeight="200" />
                                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.6', marginBottom: '2rem', maxWidth: '500px' }}>
                                    Meet the dedicated professionals behind NIRA Industries, driven by engineering expertise, teamwork, and a commitment to continuous improvement. Their skills and passion power our innovation and deliver consistent value to our customers.
                                </p>
                                <Link to="/about/company" style={{ textDecoration: 'none' }}>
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
                                            padding: '0.8rem 2rem',
                                            fontSize: '0.9rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            fontWeight: '700',
                                            textTransform: 'uppercase'
                                        }}
                                    >
                                        KNOW MORE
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
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Market Segments Section - New Reversed Overlap Style */}
            <section className="section desktop-white-section" style={{
                overflow: 'hidden'
            }}>
                <div className="container" style={{ position: 'relative' }}>
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: '0' }}>
                        {/* Content Side (Left) */}
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="mobile-overlap-reset mobile-order-first desktop-white-card"
                            style={{
                                padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 5rem)',
                                marginRight: '-10%',
                                zIndex: 2,
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '2.5rem'
                            }}
                        >
                            {/* Theme Graphic */}
                            <div style={{ flexShrink: 0, width: '60px', marginTop: '5px' }} className="mobile-hide">
                                <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 0 L20 0 L60 40 L60 60 L20 20 L0 20 Z" fill="var(--primary-color)" />
                                    <path d="M0 30 L20 30 L60 70 L60 90 L20 50 L0 50 Z" fill="var(--primary-color)" />
                                </svg>
                            </div>


                            <div>
                                <HeaderReveal text="OUR TECH" color="#333" fontWeight="200" />
                                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.6', marginBottom: '2rem', maxWidth: '500px' }}>
                                    We deliver precision-engineered solutions using advanced machinery and modern manufacturing processes. Our technology ensures consistent quality, efficient production, and reliable performance across industries.
                                </p>
                                <Link to="/segments/automotive" style={{ textDecoration: 'none' }}>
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
                                            padding: '0.8rem 2rem',
                                            fontSize: '0.9rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            fontWeight: '700',
                                            textTransform: 'uppercase'
                                        }}
                                    >
                                        Know More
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
                            </div>
                        </motion.div>

                        {/* Video Side (Right) */}
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            style={{
                                borderRadius: '8px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                zIndex: 1,
                                background: '#000'
                            }} className="mobile-hide"
                        >
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    transition: 'opacity 1s ease-in-out'
                                }}
                            >
                                <source src="/videos/Out_Tech.mp4" type="video/mp4" />
                            </video>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Clients Section - Overlapping Style */}
            <section className="section desktop-white-section" style={{
                overflow: 'hidden'
            }}>
                <div className="container" style={{ position: 'relative' }}>
                    <div className="grid grid-2" style={{ alignItems: 'center', gap: '0' }}>
                        {/* Content Card Side (Left) */}
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="mobile-overlap-reset mobile-order-first desktop-white-card"
                            style={{
                                padding: '4rem 5rem',
                                marginRight: '-10%',
                                zIndex: 2,
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '2.5rem'
                            }}
                        >
                            {/* Theme Graphic */}
                            <div style={{ flexShrink: 0, width: '60px', marginTop: '5px' }} className="mobile-hide">
                                <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 0 L20 0 L60 40 L60 60 L20 20 L0 20 Z" fill="var(--primary-color)" />
                                    <path d="M0 30 L20 30 L60 70 L60 90 L20 50 L0 50 Z" fill="var(--primary-color)" />
                                </svg>
                            </div>


                            <div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                >
                                    <h5 style={{ color: '#666', letterSpacing: '2px', fontWeight: '400', marginBottom: '0.8rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>WORKING WITH THE</h5>
                                    <HeaderReveal text="BEST CLIENTS & PARTNERS" color="#333" fontWeight="200" />
                                    <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: '1.8', marginBottom: '2.5rem', maxWidth: '500px' }}>
                                        We take pride in collaborating with industry leaders to deliver world-class precision components and manufacturing excellence.
                                    </p>
                                </motion.div>
                                <Link to="/about/clients" style={{ textDecoration: 'none' }}>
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
                                            padding: '0.8rem 2rem',
                                            fontSize: '0.9rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            fontWeight: '700',
                                            textTransform: 'uppercase'
                                        }}
                                    >
                                        Know More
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
                            </div>
                        </motion.div>

                        {/* Logo Grid Side (Right) */}
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            style={{
                                padding: '5rem 4rem',
                                borderRadius: '8px',
                                zIndex: 1,
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: '4rem 2rem',
                                alignItems: 'center',
                                justifyContent: 'center',
                                minHeight: '400px'
                            }} className="mobile-hide desktop-gray-box"
                        >
                            {loading ? (
                                <div style={{ gridColumn: 'span 3', display: 'flex', justifyContent: 'center' }}>
                                    <Loader2 className="animate-spin" size={32} color="var(--primary-color)" />
                                </div>
                            ) : clients.length > 0 ? (
                                clients.map((client, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.1 }}
                                        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                                    >
                                        <div style={{ width: '120px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <img
                                                src={client.photo}
                                                alt={client.name}
                                                width="120"
                                                height="60"
                                                loading="lazy"
                                                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                            />
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div style={{ gridColumn: 'span 3', textAlign: 'center', color: '#888' }}>
                                    Partnering with industry leaders.
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>


            <style>{`
                .animate-spin {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                @media (max-width: 1024px) {
                    .section {
                        padding: 4rem 0 !important;
                    }
                    .hero-btns { 
                        flex-direction: column !important; 
                        align-items: center; 
                        gap: 1rem !important;
                    }
                    .hero-btn-primary, .hero-btn-outline { 
                        width: 100% !important; 
                        padding: 1rem 1.5rem !important; 
                        font-size: 0.95rem !important; 
                        justify-content: center;
                        border-radius: 50px !important;
                    }
                    h1 {
                        font-size: 2.2rem !important;
                        font-weight: 700 !important;
                        line-height: 1.2 !important;
                        margin-bottom: 1.5rem !important;
                    }
                    h2 {
                        font-size: 1.8rem !important;
                        font-weight: 800 !important;
                        text-align: center !important;
                    }
                    .mobile-hide { display: none !important; }
                    .mobile-overlap-reset { 
                        margin-left: 0 !important; 
                        margin-right: 0 !important; 
                        padding: 3rem 1.5rem !important;
                        background: white !important;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.05) !important;
                        border: 1px solid #f0f0f0 !important;
                        border-radius: 12px !important;
                        flex-direction: column !important;
                        text-align: center !important;
                        align-items: center !important;
                    }
                    .mobile-order-first { order: -1 !important; }
                    .mobile-text-center { text-align: center !important; }
                    .green-para { 
                        display: block !important; 
                        font-size: 1rem !important;
                        line-height: 1.6 !important;
                        text-align: center !important;
                        margin-bottom: 2rem !important;
                        font-weight: 300 !important;
                    }
                    
                    /* Background Image Adjustments */
                    .section-dark {
                        background-attachment: scroll !important;
                        background-position: center !important;
                    }

                    /* Card refinements */
                    .card {
                        padding: 1.5rem !important;
                    }
                    .card h4 {
                        font-size: 1.1rem !important;
                        font-weight: 700 !important;
                    }
                    .card p {
                        font-size: 0.85rem !important;
                        font-weight: 400 !important;
                    }
                    
                    /* Grid gap fix */
                    .grid-4, .grid-3 {
                        gap: 1.5rem !important;
                    }
                }

                @media (min-width: 1025px) {
                    .desktop-white-section { background: white !important; }
                    .desktop-white-card { background: white !important; box-shadow: 0 30px 60px rgba(0,0,0,0.12) !important; }
                    .desktop-gray-box { background: #f8f8f8 !important; box-shadow: 0 20px 40px rgba(0,0,0,0.05) !important; }
                }
            `}</style>
        </>
    );
};

export default Home;
