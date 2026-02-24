import React from 'react';
import { motion } from 'framer-motion';

const PageHero = ({ path, backgroundImage, backgroundPosition = 'center' }) => {
    return (
        <section
            className="page-hero"
            style={{
                position: 'relative',
                height: '75vh',
                minHeight: '350px',
                display: 'flex',
                alignItems: 'flex-end',
                backgroundImage: `url('${backgroundImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: backgroundPosition,
                overflow: 'hidden'
            }}
        >
            {/* Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.85) 100%)',
                zIndex: 1
            }} />

            {/* Breadcrumb Bar */}
            <div
                className="breadcrumb-bar"
                style={{
                    position: 'relative',
                    zIndex: 10,
                    width: '100%',
                    backgroundColor: 'rgba(214, 214, 214, 0.98)',
                    padding: '1rem 2rem',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 -20px 60px rgba(0, 0, 0, 0.5)'
                }}
            >
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    fontSize: '0.9rem',
                    letterSpacing: '0.5px',
                    fontWeight: '500',
                    color: '#333'
                }}>
                    {path.map((item, index) => (
                        <span key={index}>
                            {index > 0 && <span style={{ margin: '0 8px', color: '#666' }}>&gt;</span>}
                            <span style={{
                                color: index === path.length - 1 ? 'var(--primary-color)' : 'inherit',
                                fontWeight: index === path.length - 1 ? '700' : '500'
                            }}>
                                {item}
                            </span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PageHero;
