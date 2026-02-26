import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "Do you provide custom manufacturing solutions?",
        answer: "Yes. We specialize in custom CNC wire bending, pressing, and fabricated components based on customer drawings, samples, or specifications."
    },
    {
        question: "What information is required to get a quotation?",
        answer: "To provide an accurate quotation, we require component drawings or samples, material specifications, quantity, and application details."
    },
    {
        question: "Do you support prototyping and small batch production?",
        answer: "Yes, we support prototyping, trial batches, and medium to high-volume production depending on project requirements."
    },
    {
        question: "Which industries do you serve?",
        answer: "We primarily serve automotive, electrical, and industrial manufacturing sectors, delivering precision-engineered components."
    },
    {
        question: "Where are your manufacturing facilities located?",
        answer: "Our manufacturing facilities are located in Pune and Nashik, Maharashtra."
    },
    {
        question: "What is your typical response time for enquiries?",
        answer: "Our team usually responds to enquiries within 24 working hours."
    }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <motion.div
            initial={false}
            className="faq-item"
            style={{ borderBottom: '1px solid #e2e8f0', overflow: 'hidden' }}
        >
            <motion.button
                onClick={onClick}
                style={{
                    width: '100%',
                    padding: '1.5rem 0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                }}
            >
                <span style={{ fontSize: '1.1rem', fontWeight: '800', color: isOpen ? 'var(--primary-color)' : 'black', fontFamily: 'var(--font-heading)' }}>
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ color: isOpen ? 'var(--primary-color)' : '#888' }}
                >
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </motion.div>
            </motion.button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <p style={{ paddingBottom: '1.5rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section className="section" style={{ background: 'white', padding: '5rem 0' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="container"
                style={{ maxWidth: '800px' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ color: 'black' }}>Frequently Asked Questions</h2>
                    <p style={{ color: '#666', fontSize: '1.1rem' }}>
                        Everything you need to know about our services and process.
                    </p>
                </div>

                <div style={{ borderTop: '1px solid #e2e8f0' }}>
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={activeIndex === index}
                            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default FAQ;
