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
                    color: '#333',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    rowGap: '0.25rem'
                }} className="breadcrumb-container">
                    {path.map((item, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
                            {index > 0 && <span className="breadcrumb-separator" style={{ margin: '0 8px', color: '#666', fontSize: '0.8rem' }}>&gt;</span>}
                            <span style={{
                                color: index === path.length - 1 ? 'var(--primary-color)' : 'inherit',
                                fontWeight: index === path.length - 1 ? '700' : '500',
                                whiteSpace: index === path.length - 1 ? 'normal' : 'nowrap'
                            }}>
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .page-hero {
                        height: 48vh !important;
                        min-height: 280px !important;
                        background-position: center center !important;
                        display: flex !important;
                        flex-direction: column !important;
                        justify-content: flex-end !important;
                    }
                    .breadcrumb-bar {
                        padding: 0.6rem 1rem !important;
                        margin-bottom: 0 !important;
                        margin-top: auto !important;
                    }
                    .breadcrumb-container {
                        font-size: 0.75rem !important;
                        row-gap: 0.2rem !important;
                    }
                    .breadcrumb-separator {
                        margin: 0 5px !important;
                        font-size: 0.65rem !important;
                    }
                    .breadcrumb-bar span {
                        line-height: 1.2 !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default PageHero;
