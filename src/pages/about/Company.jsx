import React from 'react';
import { Linkedin, Target, Eye, Award, TrendingUp, ShieldCheck, Globe } from "lucide-react";
import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';

const Company = () => {
    // Styles based on the theme and provided snippet structure
    const styles = {
        meetTeam: {
            position: 'relative',
            padding: '10rem 1.5rem',
            textAlign: 'center',
            backgroundImage: "url('/images/hero/team-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: '#333'
        },
        meetTeamOverlay: {
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.85)'
        },
        journeySection: {
            position: 'relative',
            padding: '12rem 1.5rem',
            backgroundImage: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('/images/hero/Journey.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            overflow: 'hidden'
        },
        leadershipSection: {
            padding: '6rem 1.5rem',
            backgroundColor: '#fff'
        },
        visionSection: {
            padding: '6rem 1.5rem',
            background: '#f5f5f5'
        },
        missionSection: {
            padding: '6rem 1.5rem',
            background: '#111',
            color: '#fff'
        },
        coreValues: {
            padding: '6rem 1.5rem',
            backgroundColor: '#fff',
            color: '#333'
        },
        policies: {
            position: 'relative',
            padding: '10rem 1.5rem',
            backgroundImage: "url('/images/hero/team-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: '#111'
        },
        joinTeam: {
            position: 'relative',
            padding: '6rem 1.5rem',
            textAlign: 'center',
            backgroundImage: "url('/images/hero/team-meeting.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#fff'
        },
        button: {
            display: 'inline-block',
            padding: '0.75rem 2.5rem',
            fontSize: '0.875rem',
            fontWeight: '700',
            letterSpacing: '1px',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            border: 'none'
        }
    };

    const leaders = [
        {
            name: "Mr. Vijay Nikam",
            title: "Co-Founder & Director",
            image: "/images/team/devendra-bapat.jpg",
            bio: [
                "Mr. Vijay Nikam is a Bachelor of Mechanical Engineering from Pune University. He plays a key role in evaluating new business opportunities and leads critical functions including New Product Development, Purchase, Finance, Business Process Transformation, and Digital Technology Adoption.",
                "With a strong focus on operational excellence, he actively drives digital initiatives and establishes a culture of continuous improvement across the organization, ensuring efficiency, scalability, and long-term value creation."
            ],
            linkedin: "#"
        },
        {
            name: "Mr. Sunil Raut",
            title: "Co-Founder & Director",
            image: "/images/team/amol-chitnis.jpg",
            bio: [
                "Mr. Sunil Raut is a Bachelor of Mechanical Engineering and MBA (Operations) from Pune University. He is responsible for identifying new business opportunities and overseeing operations and purchase functions.",
                "He provides strategic direction to the organization and plays a vital role in building a robust strategy execution framework. His leadership includes defining project scope and structure, as well as establishing systems for continuous monitoring of key deliverables and milestones to ensure successful execution."
            ],
            linkedin: "#",
            reverse: true
        }
    ];

    const values = [
        {
            number: "01",
            title: "EMPLOYEE SUCCESS",
            points: [
                "Develop people for effective empowerment.",
                "Strive for mutual success.",
                "Treat employees as an asset.",
            ],
        },
        {
            number: "02",
            title: "RESPECT & TRUST",
            points: [
                "Maintain dignity in interaction with all stake holders.",
                "Establish a culture of trust.",
                "Be mindful of people's efforts.",
            ],
        },
        {
            number: "03",
            title: "CUSTOMER FOCUS",
            points: [
                "Be an effective one stop solution provider to key customer issues.",
                "Add significant value in customers' new development projects.",
                "Be a Reliable partner.",
            ],
        },
        {
            number: "04",
            title: "PASSION FOR EXCELLENCE",
            points: [
                "Strive for world class systems, processes and standards.",
                "Embrace latest technologies and practices when viable.",
                "Prioritise environment protection & safety.",
            ],
        },
    ];

    const journeySteps = [
        { year: "2017", title: "THE FOUNDATION", desc: "NIRA Industries was established to deliver precision sheet metal and wire-formed components with a focus on quality and reliability.", icon: <Globe size={20} /> },
        { year: "2019", title: "FIRST MANUFACTURING MILESTONE", desc: "Commissioned the first manufacturing facility specializing in wire bending and sheet metal components.", icon: <Award size={20} /> },
        { year: "2021", title: "CAPACITY EXPANSION", desc: "Expanded capabilities to CNC wire bending, tube forming, sheet metal, and welded assemblies.", icon: <TrendingUp size={20} /> },
        { year: "2023", title: "DIGITAL TRANSFORMATION", desc: "Implemented end-to-end ERP for enhanced process control, planning, and material traceability.", icon: <ShieldCheck size={20} /> },
        { year: "2024", title: "MULTI-LOCATION GROWTH", desc: "Strengthened operations with manufacturing facilities at Nashik, Chakan, and Moi.", icon: <Target size={20} /> },
        { year: "2025", title: "TECHNOLOGY EXPANSION", desc: "Initiated infrastructure expansion with a 3KW Tube Laser Machine at Pune.", icon: <Globe size={20} /> },
        { year: "2026", title: "FUTURE-READY MANUFACTURING", desc: "Ongoing expansion with 5-Axis wire bending, 400-ton press brake, and ISO audit planning.", icon: <TrendingUp size={20} /> }
    ];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <PageHero
                path={['Home', 'About Us', 'Company']}
                backgroundImage="/images/hero/Company.jpeg"
            />

            {/* 1. About NIRA Industries (Overview) */}
            <section style={styles.meetTeam}>
                <div style={styles.meetTeamOverlay} />
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto' }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '300', letterSpacing: '0.15em', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                        ABOUT <span style={{ color: 'var(--primary-color)', fontWeight: '800' }}>NIRA INDUSTRIES</span>
                    </h2>
                    <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '1rem' }}>
                        NIRA Industries is a precision engineering company specializing in sheet metal, wire-formed, tube, and welded components for automotive and non-automotive industries. Established in 2017, we focus on delivering high-quality, reliable manufacturing solutions through modern processes and continuous improvement.
                    </p>
                    <p style={{ color: '#666', lineHeight: '1.8', fontSize: '1rem' }}>
                        With advanced facilities at Nashik, Chakan, and Moi, we integrate technology, digital systems, and skilled manpower to ensure operational excellence and customer satisfaction. Driven by engineering expertise and a strong work culture, we remain committed to sustainable growth, innovation, and long-term value creation.
                    </p>
                </motion.div>
            </section>

            {/* 2. Our Journey (Timeline) */}
            <section style={styles.journeySection}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '300', letterSpacing: '0.2em', textAlign: 'center', marginBottom: '5rem', textTransform: 'uppercase', color: '#fff' }}>
                        OUR <span style={{ fontWeight: '800', color: 'var(--primary-color)' }}>JOURNEY</span>
                    </h2>

                    <div style={{ position: 'relative' }}>
                        <div
                            className="timeline-line"
                            style={{
                                position: 'absolute',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                width: '2px',
                                height: '100%',
                                background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.6) 10%, rgba(255,255,255,0.6) 90%, transparent)'
                            }}
                        />

                        {journeySteps.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                style={{
                                    display: 'flex',
                                    justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
                                    alignItems: 'center',
                                    width: '100%',
                                    marginBottom: '4rem',
                                    position: 'relative'
                                }}
                                className="timeline-item"
                            >
                                <div style={{
                                    position: 'absolute',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    backgroundColor: '#fff',
                                    border: '2px solid var(--primary-color)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 5,
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                                    color: 'var(--primary-dark)'
                                }} className="timeline-node">
                                    {item.icon}
                                </div>
                                <motion.div
                                    whileHover={{
                                        scale: 1.03,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                                        borderColor: 'var(--primary-color)'
                                    }}
                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                    className="timeline-content"
                                    style={{
                                        width: '42%',
                                        padding: '2rem',
                                        backgroundColor: '#fff',
                                        borderRadius: '8px',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                                        textAlign: index % 2 === 0 ? 'right' : 'left',
                                        border: '1px solid #f5f5f5',
                                        cursor: 'pointer',
                                        transition: 'border-color 0.3s'
                                    }}
                                >
                                    <span style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--primary-color)', display: 'block', marginBottom: '0.5rem' }}>{item.year}</span>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.75rem', letterSpacing: '1px' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.6' }}>{item.desc}</p>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Leadership */}
            <section style={styles.leadershipSection}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '300', letterSpacing: '0.2em', textAlign: 'center', marginBottom: '4rem', color: '#111', textTransform: 'uppercase' }}>
                    LEADERSHIP
                </h2>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {leaders.map((leader, index) => (
                        <div
                            key={leader.name}
                            className="leadership-row"
                            style={{
                                display: 'flex',
                                flexDirection: leader.reverse ? 'row-reverse' : 'row',
                                alignItems: 'center',
                                gap: '3.5rem',
                                padding: '3rem 0',
                                borderBottom: index === leaders.length - 1 ? 'none' : '1px solid #eee',
                                flexWrap: 'wrap',
                                justifyContent: 'center'
                            }}
                        >
                            <div className="leader-image-container" style={{
                                width: '19rem',
                                height: '27rem',
                                flexShrink: 0,
                                overflow: 'hidden',
                                borderRadius: '4px',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
                                position: 'relative'
                            }}>
                                <div className="leader-image-bg" style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundImage: `url(${leader.image})`,
                                    backgroundAttachment: 'fixed',
                                    backgroundPosition: leader.reverse ? 'calc(50% + 350px) center' : 'calc(50% - 350px) center',
                                    backgroundSize: 'auto 110vh',
                                    backgroundRepeat: 'no-repeat'
                                }} />
                            </div>
                            <div style={{ flex: 1, textAlign: leader.reverse ? 'right' : 'left', minWidth: '280px' }} className="mobile-text-center">
                                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>{leader.name}</h3>
                                <p style={{ color: '#111', fontWeight: '700', fontSize: '1.1rem', marginBottom: '1.5rem' }}>{leader.title}</p>
                                {leader.bio.map((paragraph, i) => (
                                    <p key={i} style={{ color: '#666', fontSize: '1rem', lineHeight: '1.8', marginBottom: '1rem', textAlign: 'left' }}>
                                        {paragraph}
                                    </p>
                                ))}
                                <a
                                    href={leader.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '40px',
                                        height: '40px',
                                        backgroundColor: '#0077b5',
                                        color: '#fff',
                                        borderRadius: '4px',
                                        transition: 'opacity 0.3s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                                >
                                    <Linkedin size={20} fill="white" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4 & 5. Our Vision & Mission */}
            <section style={{ padding: '4rem 1.5rem', background: '#f5f5f5' }}>
                <div className="vision-mission-container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    {/* Vision */}
                    <motion.div
                        className="vision-mission-card"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10, scale: 1.02, boxShadow: '0 30px 60px rgba(0,0,0,0.12)', borderColor: 'var(--primary-color)' }}
                        transition={{ duration: 0.8 }}
                        style={{ flex: '1', minWidth: '300px', textAlign: 'center', padding: '3rem 2rem', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 15px 35px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', cursor: 'default' }}
                    >
                        <div style={{ color: 'var(--primary-dark)', marginBottom: '1.2rem' }}>
                            <Eye size={40} />
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.2rem', letterSpacing: '4px', color: '#111' }}>
                            OUR <span style={{ color: 'var(--primary-color)' }}>VISION</span>
                        </h2>
                        <p style={{ fontSize: '1rem', color: '#555', lineHeight: '1.8', fontWeight: '400' }}>
                            To be a trusted leader in precision manufacturing, driven by quality, innovation, continuous improvement, and sustainable growth.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        className="vision-mission-card"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10, scale: 1.02, boxShadow: '0 30px 60px rgba(0,0,0,0.1)', border: '1px solid var(--primary-color)' }}
                        transition={{ duration: 0.8 }}
                        style={{
                            flex: '1',
                            minWidth: '300px',
                            textAlign: 'center',
                            padding: '3rem 2rem',
                            backgroundColor: '#f4f5f7',
                            color: '#444',
                            borderRadius: '12px',
                            boxShadow: '0 15px 35px rgba(0,0,0,0.05)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'default',
                        }}
                    >
                        <div style={{ marginBottom: '1.2rem' }}>
                            <img
                                src="/images/Logo/target.png"
                                alt="Mission Target"
                                style={{ width: '48px', height: '48px', objectFit: 'contain' }}
                            />
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.2rem', letterSpacing: '4px', color: '#111' }}>
                            OUR <span style={{ color: 'var(--primary-color)' }}>MISSION</span>
                        </h2>
                        <p style={{ fontSize: '1rem', color: '#555', lineHeight: '1.8', fontWeight: '500' }}>
                            To deliver precision-engineered components through advanced manufacturing and digital integration, ensuring consistent quality, customer satisfaction, and long-term value.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 6. Core Values */}
            <section style={styles.coreValues}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '300', letterSpacing: '0.2em', textAlign: 'center', marginBottom: '1rem', color: '#111' }}>
                    CORE <span style={{ color: 'var(--primary-color)', fontWeight: '800' }}>VALUES</span>
                </h2>
                <p style={{ textAlign: 'center', color: '#666', maxWidth: '40rem', margin: '0 auto 4rem', fontSize: '1rem', lineHeight: '1.8' }}>
                    The culture of any company is largely defined by the core values it adopts and lives by. We,
                    at NIRA, are committed to building a purposeful and inspiring place to work.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                    {values.map((v) => (
                        <motion.div
                            key={v.number}
                            className="value-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10, backgroundColor: '#ffffff', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderColor: 'var(--primary-color)' }}
                            viewport={{ once: true }}
                            style={{ textAlign: 'left', padding: '3rem 1.5rem', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '1px solid transparent', transition: 'all 0.3s ease' }}
                        >
                            <span style={{ fontSize: '4rem', fontWeight: '800', color: 'var(--primary-color)', opacity: 0.8, lineHeight: '1', display: 'block', marginBottom: '1rem' }}>{v.number}</span>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#111', marginBottom: '1.5rem', letterSpacing: '1px' }}>{v.title}</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {v.points.map((point, i) => (
                                    <li key={i} style={{ fontSize: '0.9rem', color: '#555', marginBottom: '0.75rem', lineHeight: '1.6', display: 'flex', gap: '10px' }}>
                                        <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>•</span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 7. Our Policies */}
            <section style={styles.policies}>
                <div style={styles.meetTeamOverlay} />
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ position: 'relative', zIndex: 10 }}
                >
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '300', letterSpacing: '0.2em', textAlign: 'center', marginBottom: '4rem', color: '#111' }}>
                        OUR POLICIES
                    </h2>
                    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                        <motion.div
                            className="policy-card"
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', borderColor: 'var(--primary-color)' }}
                            style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: '8px', border: '1px solid transparent', boxShadow: '0 10px 20px rgba(0,0,0,0.02)', transition: 'all 0.3s ease' }}
                        >
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#111', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '8px', height: '24px', backgroundColor: 'var(--primary-color)' }} />
                                SPECIAL HEALTHCARE LEAVES
                            </h3>
                            <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.8' }}>
                                At NIRA Industries, we respect and support the well-being of our employees. To promote a healthy and inclusive workplace, we offer special healthcare leave for women employees, recognizing their unique needs while balancing professional and personal responsibilities.
                            </p>
                        </motion.div>
                        <motion.div
                            className="policy-card"
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', borderColor: 'var(--primary-color)' }}
                            style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: '8px', border: '1px solid transparent', boxShadow: '0 10px 20px rgba(0,0,0,0.02)', transition: 'all 0.3s ease' }}
                        >
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#111', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '8px', height: '24px', backgroundColor: 'var(--primary-color)' }} />
                                WORK-LIFE BALANCE
                            </h3>
                            <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.8' }}>
                                We believe that employee well-being is essential for sustained performance. NIRA Industries promotes a healthy work-life balance through supportive leave policies and a positive work environment, enabling employees to perform effectively and grow with the organization.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* Join Our Team CTA */}
            <section style={{
                position: 'relative',
                height: '600px',
                backgroundImage: "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)'
            }}>
                <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.6)' }} />

                <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                    <motion.div
                        className="join-team-box"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            backgroundColor: '#fff',
                            padding: '4rem 5rem 4rem 6rem',
                            maxWidth: '720px',
                            margin: '0 auto',
                            position: 'relative',
                            boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
                            textAlign: 'center'
                        }}
                    >
                        {/* Yellow Accent Graphic */}
                        <div style={{
                            position: 'absolute',
                            left: 0,
                            top: '20%',
                            bottom: '20%',
                            width: '45px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            gap: '8px',
                            overflow: 'hidden'
                        }}>
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} style={{
                                    width: '100%',
                                    height: '3.5px',
                                    backgroundColor: '#FFB32F',
                                    transform: 'rotate(45deg) translateX(-15px)',
                                    transformOrigin: 'left'
                                }} />
                            ))}
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} style={{
                                    width: '100%',
                                    height: '3.5px',
                                    backgroundColor: '#FFB32F',
                                    transform: 'rotate(-45deg) translateX(-15px)',
                                    transformOrigin: 'left'
                                }} />
                            ))}
                        </div>

                        <h2 style={{
                            fontSize: '3.5rem',
                            fontWeight: '900',
                            margin: 0,
                            display: 'flex',
                            gap: '1rem',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            lineHeight: '1.1',
                            textShadow: '0 2px 10px rgba(0,0,0,0.05)'
                        }}>
                            <span style={{ color: '#333', letterSpacing: '1px' }}>JOIN</span>
                            <span style={{ color: '#FFB32F', letterSpacing: '1px' }}>OUR TEAM</span>
                        </h2>

                        <p style={{ color: '#555', fontSize: '1.25rem', margin: '2rem 0 2.5rem', lineHeight: '1.6', fontWeight: '500' }}>
                            View the job openings and be a part of our NIRA family.
                            Accelerate your careers with us.
                        </p>

                        <a
                            href="/careers"
                            style={{
                                backgroundColor: '#FFB32F',
                                color: '#fff',
                                padding: '1.2rem 3rem',
                                fontWeight: '800',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                fontSize: '1rem',
                                display: 'inline-block',
                                border: 'none',
                                textDecoration: 'none',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.backgroundColor = '#e6a12b';
                                e.currentTarget.style.transform = 'translateY(-3px)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.backgroundColor = '#FFB32F';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            VIEW JOBS
                        </a>
                    </motion.div>
                </div>
            </section>
            <style>{`
                @media (max-width: 1024px) {
                    .section-padding {
                        padding: 4rem 1.5rem !important;
                    }
                    h2 {
                        font-size: 1.8rem !important;
                        text-align: center !important;
                    }
                    
                    /* Leadership Section Fix */
                    .leadership-row {
                        flex-direction: column !important;
                        gap: 2rem !important;
                        padding: 2rem 0 !important;
                    }
                    .leader-image-container {
                        width: 100% !important;
                        height: 350px !important;
                        max-width: 300px !important;
                    }
                    .leader-image-bg {
                        background-attachment: scroll !important;
                        background-position: center top !important;
                        background-size: cover !important;
                    }
                    .mobile-text-center {
                        text-align: center !important;
                    }
                    .mobile-text-center p {
                        text-align: center !important;
                    }

                    /* Vision & Mission Cards */
                    .vision-mission-container {
                        flex-direction: column !important;
                    }
                    .vision-mission-card {
                        padding: 2.5rem 1.5rem !important;
                        min-width: 100% !important;
                    }
                    
                    /* Timeline Fixes */
                    .timeline-item {
                        flex-direction: column !important;
                        align-items: flex-start !important;
                        padding-left: 45px !important;
                        margin-bottom: 3rem !important;
                    }
                    .timeline-node {
                        left: 0 !important;
                        transform: none !important;
                        width: 40px !important;
                        height: 40px !important;
                    }
                    .timeline-content {
                        width: 100% !important;
                        text-align: left !important;
                        padding: 1.5rem !important;
                    }
                    .timeline-line {
                        left: 20px !important;
                        transform: none !important;
                    }

                    /* Policies & Values */
                    .policy-card {
                        padding: 1.5rem !important;
                    }
                    .value-card {
                        padding: 2rem 1.5rem !important;
                    }
                    
                    /* CTA Box */
                    .join-team-box {
                        padding: 3rem 1.5rem !important;
                        width: 90% !important;
                    }
                    .join-team-box h2 {
                        font-size: 2.2rem !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Company;
