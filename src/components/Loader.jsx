import { motion } from 'framer-motion';

const Loader = () => {
    // Variants for staggered letter animation
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const letter = {
        hidden: { y: 100, opacity: 0 },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100vh',
                background: '#000000',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                overflow: 'hidden'
            }}
        >
            <div style={{ position: 'relative', textAlign: 'center' }}>
                {/* Main Text Staggered Animation */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        marginBottom: '0.5rem'
                    }}
                >
                    {['N', 'I', 'R', 'A'].map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letter}
                            style={{
                                display: 'inline-block',
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'clamp(4rem, 10vw, 8rem)',
                                fontWeight: '800',
                                color: 'white',
                                lineHeight: 1
                            }}
                        >
                            {char}
                        </motion.span>
                    ))}
                    <motion.span
                        variants={letter}
                        style={{
                            display: 'inline-block',
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(4rem, 10vw, 8rem)',
                            fontWeight: '800',
                            color: 'var(--primary-color)',
                            lineHeight: 1
                        }}
                    >

                    </motion.span>
                </motion.div>

                {/* Animated Line */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '100%', opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
                    style={{
                        height: '4px',
                        background: 'linear-gradient(90deg, transparent, var(--primary-color), transparent)',
                        margin: '0 auto',
                        borderRadius: '2px',
                        position: 'relative',
                        zIndex: 1
                    }}
                />

                {/* Subtitle Reveal */}
                <motion.div
                    initial={{ opacity: 0, y: 10, letterSpacing: '0px' }}
                    animate={{ opacity: 1, y: 0, letterSpacing: '8px' }}
                    transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
                    style={{
                        marginTop: '1.5rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: '1.1rem',
                        fontWeight: '500',
                        fontFamily: 'var(--font-body)',
                        textTransform: 'uppercase'
                    }}
                >
                    INDUSTRIES
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Loader;
