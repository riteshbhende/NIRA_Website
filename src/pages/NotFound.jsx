import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Loader2 } from 'lucide-react';

const NotFound = () => {
    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4rem 2rem',
            background: '#fff',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Accent Graphics */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '40%',
                height: '40%',
                background: 'rgba(255, 192, 61, 0.05)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                zIndex: 0
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-5%',
                width: '30%',
                height: '30%',
                background: 'rgba(0, 0, 0, 0.03)',
                borderRadius: '50%',
                filter: 'blur(60px)',
                zIndex: 0
            }} />

            <div style={{ maxWidth: '600px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span style={{
                        fontSize: '0.85rem',
                        fontWeight: '800',
                        letterSpacing: '4px',
                        color: 'var(--primary-color)',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '1rem'
                    }}>
                        Error Code: 404
                    </span>

                    <h1 style={{
                        fontSize: 'clamp(3rem, 10vw, 8rem)',
                        fontWeight: '900',
                        margin: '2rem 0 4rem',
                        lineHeight: '0.9',
                        color: 'black',
                        fontFamily: "'Montserrat', sans-serif"
                    }}>
                        Page <span style={{ color: 'var(--primary-color)' }}>NOT FOUND</span>
                    </h1>


                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <motion.div whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                to="/"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '1.2rem 2.5rem',
                                    backgroundColor: 'black',
                                    color: 'white',
                                    textDecoration: 'none',
                                    fontWeight: '800',
                                    fontSize: '0.9rem',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase'
                                }}
                            >
                                <Home size={18} />
                                Back to Home
                            </Link>
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;
