import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';

const SubPage = ({ title, category, description, image }) => {
    const breadcrumbPath = ['Home', category, title];

    return (
        <div className="page-wrapper">
            <PageHero
                path={breadcrumbPath}
                backgroundImage={image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"}
            />

            <section className="section section-light">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="container"
                    style={{ maxWidth: '900px', textAlign: 'center' }}
                >
                    <p style={{ fontSize: '1.3rem', lineHeight: '1.8', color: 'var(--text-dark)', fontWeight: '500' }}>
                        {description}
                    </p>
                </motion.div>
            </section>
        </div>
    );
};

export default SubPage;
