import { motion } from 'framer-motion';
import { ChevronRight } from "lucide-react";
import PageHero from '../../components/PageHero';

// Sub-component for Manufacturing and Testing processes
const ProcessCard = ({ title, points, imageUrl, reverse }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        style={{
            display: 'flex',
            flexDirection: reverse ? 'row-reverse' : 'row',
            alignItems: 'center',
            gap: '3.5rem',
            padding: '3rem 0',
            flexWrap: 'wrap',
            justifyContent: 'center'
        }}
    >
        <motion.div
            whileHover={{ y: -4, boxShadow: '0 25px 50px rgba(0,0,0,0.12)' }}
            style={{
                width: '100%',
                maxWidth: '550px',
                flexShrink: 0,
                overflow: 'hidden',
                borderRadius: '16px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                backgroundColor: '#fdfdfd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                border: '1px solid rgba(0,0,0,0.02)'
            }}
        >
            <motion.img
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                src={imageUrl}
                alt={title}
                style={{
                    width: '100%',
                    maxHeight: '400px',
                    objectFit: 'contain',
                    padding: '20px'
                }}
                loading="lazy"
            />
        </motion.div>
        <div style={{ flex: 1, textAlign: 'left', minWidth: '300px' }}>
            <motion.h3
                initial={{ opacity: 0, x: reverse ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{
                    fontSize: '1.75rem',
                    fontWeight: '800',
                    color: '#111',
                    marginBottom: '1.5rem',
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    position: 'relative',
                    display: 'inline-block'
                }}
            >
                {title}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '60px' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    style={{
                        height: '4px',
                        backgroundColor: 'var(--primary-color)',
                        marginTop: '8px',
                        borderRadius: '2px'
                    }}
                />
            </motion.h3>
            <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                textAlign: 'left'
            }}>
                {points.map((point, i) => (
                    <motion.li
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + (i * 0.1) }}
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '1rem',
                            color: '#444',
                            fontSize: '1.05rem',
                            lineHeight: '1.7',
                            marginBottom: '1.2rem',
                            cursor: 'default',
                            transition: 'color 0.3s'
                        }}
                    >
                        <span
                            style={{
                                color: 'var(--primary-color)',
                                fontWeight: 'bold',
                                flexShrink: 0,
                                fontSize: '1.2rem',
                                display: 'flex',
                                alignItems: 'center'
                            }}
                        >
                            <ChevronRight size={18} />
                        </span>
                        <span>{point}</span>
                    </motion.li>
                ))}
            </ul>
        </div>
    </motion.div>
);

const Infrastructure = () => {
    const processes = [
        {
            title: "3-AXIS TUBE BENDING",
            points: [
                "Advanced 3-Axis tube bending technology for high-precision geometries.",
                "Capable of handling complex bends with consistent accuracy across large production volumes.",
                "Optimized for automotive exhaust systems, seat frames, and industrial tubing.",
            ],
            imageUrl: "/images/Machines/3-axis-tube-bending-machines.png",
        },
        {
            title: "6 KW LASER CUTTING",
            points: [
                "High-power 6 KW fiber laser cutting machine for precision sheet metal profiling.",
                "Capable of cutting thick materials with clean edges and minimal heat-affected zones.",
                "Integrated CNC control ensures tight tolerances for complex industrial components.",
            ],
            imageUrl: "/images/Machines/6 KW Laser Cutting Machine.jpg.jpeg",
            reverse: true,
        },
        {
            title: "CNC WIRE BENDING (3 & 5 AXIS)",
            points: [
                "Our facility is equipped with both 3-Axis and 5-Axis CNC wire bending machines.",
                "The 5-Axis capability allows for extremely complex 3D forms without requiring manual intervention.",
                "Versatile processing for a wide range of wire diameters and material specifications.",
            ],
            imageUrl: "/images/Machines/CNC 5 AXIS WIRE BENDING Machine.jpg.jpeg",
        },
        {
            title: "ROBOTIC WELDING CELL",
            points: [
                "Automated Robot Cells for high-speed, consistent MIG and Spot welding.",
                "Equipped with advanced sensors to ensure structural integrity and perfect weld seams.",
                "Reduced cycle times and improved safety through state-of-the-art robotic integration.",
            ],
            imageUrl: "/images/Machines/Robot Cell.png",
            reverse: true,
        },
        {
            title: "MIG & ARC WELDING",
            points: [
                "Utilizing professional Panasonic MIG Welding machines for superior joinery quality.",
                "Precise control over heat and penetration for critical structural components.",
                "Expertly operated by certified welding professionals to meet international safety standards.",
            ],
            imageUrl: "/images/Machines/Panasonic MIG Welding Machine.jpg.jpeg",
        },
        {
            title: "SPOT & PROJECTION WELDING",
            points: [
                "Dedicated Spot Cum Projection welding machines for efficient metal joining.",
                "Ideal for automotive body parts, chassis components, and localized reinforcement.",
                "Ensures high-strength bonds with clean surface finishes.",
            ],
            imageUrl: "/images/Machines/Spot Cum Projection Welding Machines.jpg.jpeg",
            reverse: true,
        },
        {
            title: "ROD & WIRE PREPARATION",
            points: [
                "Specialized Rod & Wire Straightening machines for flawless material preparation.",
                "Integrated Rod & Tube end forming technology for specialized assembly requirements.",
                "Maintains material properties while achieving perfect alignment for downstream processes.",
            ],
            imageUrl: "/images/Machines/Rod & tube end forming machine.jpg.jpeg",
        },
        {
            title: "PRESSING & RIVETING",
            points: [
                "Heavy-duty 80T Pneumatic Press for high-tonnage stamping and forming.",
                "Orbital Riveting machines for secure, permanent mechanical assembly.",
                "High-speed operation with consistent force application for repeatable quality.",
            ],
            imageUrl: "/images/Machines/Orbital Riveting Machine.jpg.jpeg",
            reverse: true,
        },
    ];

    const tests = [
        {
            title: "DIMENSIONAL CALIBRATION",
            points: [
                "Rigorous dimensional verification using high-precision calibrated equipment.",
                "Ensures every component aligns perfectly with customer blueprints and tolerances.",
            ],
            imageUrl: "/images/Machines/Rod & Wire Straightening Machine.jpg.jpeg",
        },
    ];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <PageHero
                path={['Home', 'Technology', 'Infrastructure']}
                backgroundImage="/images/hero/Technology.jpeg"
            />

            {/* Intro Section */}
            <section
                className="section-light"
                style={{
                    position: 'relative',
                    padding: '10rem 1.5rem',
                    textAlign: 'center',
                    backgroundImage: "url('/images/hero/team-bg.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                }}
            >
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.85)' }} />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto' }}
                >
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '300', letterSpacing: '0.15em', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                        INFRASTRUCTURE <span style={{ color: 'var(--primary-color)', fontWeight: '800' }}>& FACILITIES</span>
                    </h1>
                    <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '1rem' }}>
                        At NIRA Industries, we invest in modern infrastructure and advanced manufacturing technologies to deliver precision, quality, and reliability. Our facilities are designed for efficient production, consistent processes, and continuous improvement with a strong customer focus.
                    </p>
                    <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '1rem' }}>
                        We operate advanced manufacturing units at Nashik, Chakan, and Moi, equipped with CNC wire bending, sheet metal, tube forming, welding, and assembly capabilities. ERP-driven digital systems enable effective planning, inventory control, and complete material traceability.
                    </p>
                    <p style={{ color: '#666', lineHeight: '1.8', fontSize: '1rem' }}>
                        With ongoing capacity expansion and the addition of advanced equipment such as tube laser cutting and high-tonnage press brakes, NIRA Industries is committed to world-class manufacturing standards, faster lead times, and sustainable growth.
                    </p>
                </motion.div>
            </section>

            {/* Manufacturing Processes Section */}
            <section style={{ padding: '4rem 1.5rem', background: '#fff' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2rem', fontWeight: '300', letterSpacing: '0.2em', textAlign: 'center', marginBottom: '3rem', color: '#111', textTransform: 'uppercase' }}
                >
                    MANUFACTURING PROCESSES
                </motion.h2>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {processes.map((process, index) => (
                        <ProcessCard key={process.title} {...process} />
                    ))}
                </div>
            </section>

            {/* Testing Facility Section */}
            <section className="section-light" style={{ padding: '4rem 1.5rem', background: '#f9f9f9' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: '2rem', fontWeight: '300', letterSpacing: '0.2em', textAlign: 'center', marginBottom: '3rem', color: '#111', textTransform: 'uppercase' }}
                >
                    TESTING FACILITY
                </motion.h2>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {tests.map((test, index) => (
                        <ProcessCard key={test.title} {...test} />
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Infrastructure;
