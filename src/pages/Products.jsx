import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import PageHero from '../components/PageHero';

const VideoModal = ({ videoId, isOpen, onClose, title }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(8px)',
                    padding: '2rem'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '1000px',
                        aspectRatio: '16/9',
                        background: 'black',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                            background: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '40px',
                            height: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            zIndex: 10,
                            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                            transition: 'transform 0.2s',
                            color: 'black'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <X size={24} />
                    </button>

                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&origin=${window.location.origin}`}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const ProductCard = ({ product, idx }) => {
    const [currentImg, setCurrentImg] = useState(0);
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [showMore, setShowMore] = useState(false);

    const getYouTubeId = (url) => {
        const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
        const match = url?.match(regex);
        return match ? match[1] : null;
    };

    const videoId = getYouTubeId(product.youtube_url || product.yt_link);
    const images = product.images || [product.image_url];

    const nextImg = (e) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev + 1) % images.length);
    };

    const prevImg = (e) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev - 1 + images.length) % images.length);
    };

    const words = product.description?.split(' ') || [];
    const isLong = words.length > 10;
    const displayDescription = isLong && !showMore
        ? words.slice(0, 10).join(' ') + '...'
        : product.description;

    return (
        <>
            <motion.div
                className="card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                whileHover={{
                    y: -12,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    borderColor: 'var(--primary-color)'
                }}
                style={{
                    border: '1px solid #eee',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    background: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
            >
                {/* Image Slider Container */}
                <div
                    style={{
                        width: '100%',
                        height: '240px',
                        borderRadius: '12px',
                        background: '#f8fafc',
                        marginBottom: '1.5rem',
                        overflow: 'hidden',
                        position: 'relative',
                        border: '1px solid var(--primary-color)',
                        opacity: 0.8
                    }}
                >
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentImg}
                            src={images[currentImg]}
                            alt={`${product.name} ${currentImg + 1}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </AnimatePresence>

                    {/* Navigation Arrows for Internal Slider */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={prevImg}
                                style={{
                                    position: 'absolute',
                                    left: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'rgba(255,255,255,0.9)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '36px',
                                    height: '36px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    zIndex: 5,
                                    color: 'black',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'var(--primary-color)';
                                    e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                                    e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                                }}
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                onClick={nextImg}
                                style={{
                                    position: 'absolute',
                                    right: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'rgba(255,255,255,0.9)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '36px',
                                    height: '36px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    zIndex: 5,
                                    color: 'black',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'var(--primary-color)';
                                    e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                                    e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                                }}
                            >
                                <ChevronRight size={20} />
                            </button>
                        </>
                    )}

                    {/* Video Play Button Overlay */}
                    {videoId && (
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            onClick={() => setIsVideoOpen(true)}
                            style={{
                                position: 'absolute',
                                bottom: '15px',
                                right: '15px',
                                background: 'var(--primary-color)',
                                color: 'var(--text-heading)',
                                borderRadius: '50px',
                                padding: '0.7rem 1.4rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.6rem',
                                cursor: 'pointer',
                                boxShadow: '0 8px 20px rgba(255, 192, 61, 0.3)',
                                zIndex: 6,
                                fontWeight: '800',
                                fontSize: '0.75rem',
                                letterSpacing: '1px'
                            }}
                        >
                            <Play size={16} fill="currentColor" />
                        </motion.div>
                    )}

                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{
                        background: 'rgba(255, 192, 61, 0.1)',
                        color: 'var(--primary-color)',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        textTransform: 'uppercase'
                    }}>
                        {product.category}
                    </span>
                </div>

                <h3 style={{
                    color: 'var(--text-heading)',
                    marginBottom: '0.75rem',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    fontFamily: 'var(--font-heading)'
                }}>
                    {product.name}
                </h3>
                <p style={{
                    color: 'var(--text-dark)',
                    marginBottom: '1.5rem',
                    lineHeight: '1.7',
                    flexGrow: 1,
                    fontSize: '0.95rem',
                    fontFamily: 'var(--font-body)',
                    fontWeight: '300'
                }}>
                    {displayDescription}
                    {isLong && (
                        <span
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowMore(!showMore);
                            }}
                            style={{
                                color: 'var(--primary-color)',
                                fontWeight: '700',
                                cursor: 'pointer',
                                marginLeft: '0.5rem',
                                fontSize: '0.85rem'
                            }}
                            onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                            onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                        >
                            {showMore ? ' ...less' : ' ...more'}
                        </span>
                    )}
                </p>

            </motion.div>

            {/* Video Lightbox Modal */}
            <VideoModal
                isOpen={isVideoOpen}
                onClose={() => setIsVideoOpen(false)}
                videoId={videoId}
                title={product.name}
            />
        </>
    );
};

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'slider'
    const [sliderIndex, setSliderIndex] = useState(0);

    const nextSlide = () => {
        setSliderIndex((prev) => (prev + 1) % products.length);
    };

    const prevSlide = () => {
        setSliderIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, 'products'));
                const productsList = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        ...data,
                        images: Array.isArray(data.image_url) ? data.image_url : (data.image_url ? [data.image_url] : []),
                        yt_link: data.youtube_url || null
                    };
                });
                setProducts(productsList);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="page-wrapper">
            <PageHero
                path={['Home', 'Products']}
                backgroundImage="/images/hero/Products.jpg"
            />

            {/* Products Grid */}
            <section className="section" style={{ background: '#fcfcfc', padding: '5rem 1.5rem 8rem' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center', marginBottom: '5rem' }}
                    >
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '400', color: '#666', marginBottom: '0.5rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                            OUR <span style={{ color: 'var(--primary-color)', fontWeight: '800' }}>PRODUCTS</span>
                        </h2>
                        <div style={{ width: '60px', height: '4px', background: 'var(--primary-color)', margin: '1.5rem auto 0' }} />
                    </motion.div>

                    {loading ? (
                        <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading products...</p>
                    ) : (
                        <div className="grid grid-3">
                            {products.map((product, idx) => (
                                <ProductCard key={product.id || idx} product={product} idx={idx} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--light-bg)', textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="container"
                >
                    <h2 style={{ marginBottom: '1.5rem', color: 'black' }}>Need a Custom Solution?</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', color: 'var(--text-dark)' }}>
                        We specialize in custom manufacturing. Send us your drawings or requirements, and we'll provide a competitive quote.
                    </p>
                    <Link to="/contact" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
                        Enquire Now
                    </Link>
                </motion.div>
            </section>
        </div>
    );
};

export default Products;
