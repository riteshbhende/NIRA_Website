import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Briefcase, MapPin, Clock, IndianRupee, ListChecks, Users, X, Info, Upload, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import PageHero from '../../components/PageHero';
import { AngledSlider } from '../../components/AngledSlider';
import { db, storage } from '../../config/firebase';
import { collection, query, where, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const CareerContent = () => {
    const navigate = useNavigate();
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedJob, setSelectedJob] = useState(null);
    const [isApplying, setIsApplying] = useState(false);
    const fileInputRef = useRef(null);

    const [appData, setAppData] = useState({
        name: '',
        email: '',
        phone: '',
        experience: '',
        resume: null,
        message: ''
    });

    const [appStatus, setAppStatus] = useState({
        loading: false,
        success: false,
        error: null,
        uploadProgress: 0
    });

    useEffect(() => {
        const q = query(
            collection(db, 'job_roles'),
            where('status', '==', 'active'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const jobsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setJobs(jobsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching jobs:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleViewDetails = (jobId) => {
        navigate(`/careers/${jobId}`);
    };

    const handleApplyClick = (job) => {
        setSelectedJob(job);
        setIsApplying(true);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                setAppStatus({ ...appStatus, error: 'File size too large. Max 2MB allowed.' });
                return;
            }
            if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type)) {
                setAppStatus({ ...appStatus, error: 'Invalid file type. Please upload PDF or Word document.' });
                return;
            }
            setAppData({ ...appData, resume: file });
            setAppStatus({ ...appStatus, error: null });
        }
    };

    const handleAppSubmit = async (e) => {
        e.preventDefault();

        if (!appData.resume) {
            setAppStatus({ ...appStatus, error: 'Please upload your resume.' });
            return;
        }

        if (appData.phone.replace(/\D/g, '').length < 10) {
            setAppStatus({ ...appStatus, error: 'Enter valid 10-digit phone number' });
            return;
        }

        setAppStatus({ ...appStatus, loading: true, error: null });

        try {
            // 1. reCAPTCHA
            if (!executeRecaptcha) {
                throw new Error('Security service not available. Please try again.');
            }
            const recaptchaToken = await executeRecaptcha('career_application');

            // 2. Read File as Base64
            const reader = new FileReader();
            const fileBase64Promise = new Promise((resolve, reject) => {
                reader.onload = () => resolve(reader.result.split(',')[1]);
                reader.onerror = reject;
                reader.readAsDataURL(appData.resume);
            });
            const fileBase64 = await fileBase64Promise;

            // 3. Send Direct Email Notification via Cloud Function (No Storage/Firestore)
            const response = await fetch('https://us-central1-nira-55d6c.cloudfunctions.net/sendContactEmail', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: appData.name,
                    email: appData.email,
                    subject: `Job Application: ${selectedJob?.title || 'General Role'}`,
                    message: `A new job application has been submitted through the NIRA Careers Portal.\n\n` +
                        `APPLICANT DETAILS:\n` +
                        `------------------\n` +
                        `Name: ${appData.name}\n` +
                        `Email: ${appData.email}\n` +
                        `Phone: ${appData.phone}\n` +
                        `Experience: ${appData.experience}\n` +
                        `Role: ${selectedJob?.title || 'General Application'}\n\n` +
                        `Note: This applicant has been verified via reCAPTCHA v3. Resume is attached to this email.`,
                    recaptchaToken: recaptchaToken,
                    attachment: {
                        filename: appData.resume.name,
                        content: fileBase64
                    }
                }),
            });

            if (!response.ok) throw new Error('Failed to send application. Please try again.');

            setAppStatus({ loading: false, success: true, error: null });

            // Reset form
            setTimeout(() => {
                setIsApplying(false);
                setSelectedJob(null);
                setAppStatus({ loading: false, success: false, error: null });
                setAppData({ name: '', email: '', phone: '', experience: '', resume: null, message: '' });
            }, 3000);

        } catch (err) {
            console.error('Application Error:', err);
            setAppStatus({ loading: false, success: false, error: err.message });
        }
    };

    const lifeImages = [
        { id: 1, url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800', title: 'Collaborative Environment' },
        { id: 2, url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800', title: 'Advanced Infrastructure' },
        { id: 3, url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800', title: 'Our Diverse Team' },
        { id: 4, url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800', title: 'Team Excellence' },
        { id: 5, url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800', title: 'Leadership & Mentorship' },
        { id: 6, url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800', title: 'Expert Engineering' },
    ];

    return (
        <div className="page-wrapper">
            <PageHero
                path={['Home', 'About Us', 'Careers']}
                backgroundImage="/images/hero/Career.avif"
                backgroundPosition="center 60%"
            />

            {/* Introduction */}
            <section className="section" style={{ background: 'white' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="container"
                    style={{ textAlign: 'center', maxWidth: '800px' }}
                >
                    <h2 style={{ color: 'black', marginBottom: '1.5rem' }}>Why Work With Us?</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-dark)', lineHeight: '1.8' }}>
                        At Nira Industries, we believe that our people are our greatest asset. We foster a culture of innovation,
                        continuous learning, and excellence. Whether you are an experienced professional or starting your careers,
                        we provide opportunities to work on challenging projects and grow with us.
                    </p>
                </motion.div>
            </section>

            {/* Life at NIRA Section */}
            <section className="section" style={{ background: '#fcfcfc', padding: '6rem 0', overflow: 'hidden' }}>
                <div className="container" style={{ marginBottom: '3rem' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center' }}
                    >
                        <h5 style={{ color: 'var(--primary-color)', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase' }}>OUR CULTURE</h5>
                        <h2 style={{ fontSize: '3rem', fontWeight: '800', color: 'black' }}>Life at <span style={{ color: 'var(--primary-color)' }}>NIRA</span></h2>
                        <div style={{ width: '80px', height: '4px', background: 'var(--primary-color)', margin: '1.5rem auto' }}></div>
                    </motion.div>
                </div>

                <div style={{ padding: '0 0' }}>
                    <AngledSlider items={lifeImages} speed={40} angle={15} />
                </div>
            </section>

            {/* Open Positions */}
            <section className="section" style={{ background: 'var(--light-bg)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
                    >
                        <h2 style={{ color: 'var(--primary-color)', fontSize: '2rem', fontWeight: '800' }}>Current Openings</h2>
                        <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.9rem' }}>Join our team of experts and shape the future of industrial excellence.</p>
                    </motion.div>

                    <div className="grid grid-2" style={{ gap: '2.5rem' }}>
                        {loading ? (
                            <div style={{ gridColumn: 'span 2', textAlign: 'center', padding: '3rem' }}>
                                <div className="loader">Loading positions...</div>
                            </div>
                        ) : jobs.length === 0 ? (
                            <div style={{ gridColumn: 'span 2', textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '12px' }}>
                                <Briefcase size={48} color="#ccc" style={{ marginBottom: '1rem' }} />
                                <h3 style={{ color: '#888' }}>No open positions at the moment.</h3>
                                <p style={{ color: '#999' }}>Check back later or send us your resume for future consideration.</p>
                            </div>
                        ) : (
                            jobs.map((job) => (
                                <motion.div
                                    key={job.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{
                                        y: -5,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                                        borderColor: 'var(--primary-color)'
                                    }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        background: 'white',
                                        padding: '2rem',
                                        borderRadius: '16px',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                                        border: '1px solid #f0f0f0',
                                        borderLeft: '5px solid var(--primary-color)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        transition: 'all 0.3s ease',
                                        height: '100%'
                                    }}
                                >
                                    <h3 style={{
                                        color: 'black',
                                        marginBottom: '0.75rem',
                                        fontSize: '1.3rem',
                                        fontWeight: '800',
                                        lineHeight: '1.3',
                                        fontFamily: "'Montserrat', sans-serif"
                                    }}>
                                        {job.title}
                                    </h3>

                                    <div style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: '0.85rem',
                                        marginBottom: '1.25rem',
                                        color: '#777',
                                        fontSize: '0.75rem',
                                        fontWeight: '600'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <MapPin size={14} color="var(--primary-color)" style={{ opacity: 0.7 }} />
                                            <span>{job.location}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <Briefcase size={14} color="var(--primary-color)" style={{ opacity: 0.7 }} />
                                            <span>{job.employmentType || job.type}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <Users size={14} color="var(--primary-color)" style={{ opacity: 0.7 }} />
                                            <span>{job.department || 'Engineering'}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <IndianRupee size={14} color="var(--primary-color)" style={{ opacity: 0.7 }} />
                                            <span>{job.salaryRange || 'Competitive'}</span>
                                        </div>
                                    </div>

                                    <p style={{
                                        marginBottom: '2rem',
                                        color: '#666',
                                        lineHeight: '1.6',
                                        fontSize: '0.85rem',
                                        flex: 1,
                                        opacity: 0.9
                                    }}>
                                        {job.description.length > 140 ? `${job.description.substring(0, 140)}...` : job.description}
                                    </p>

                                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
                                        <button
                                            onClick={() => handleViewDetails(job.id)}
                                            style={{
                                                flex: 1,
                                                padding: '0.75rem',
                                                background: 'white',
                                                border: '2px solid var(--primary-color)',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                color: '#111',
                                                fontWeight: '800',
                                                fontSize: '0.8rem',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 179, 47, 0.05)'}
                                            onMouseLeave={(e) => e.target.style.background = 'white'}
                                        >
                                            <Info size={16} /> View Details
                                        </button>
                                        <button
                                            onClick={() => handleApplyClick(job)}
                                            style={{
                                                flex: 1,
                                                padding: '0.75rem',
                                                background: 'var(--primary-color)',
                                                border: 'none',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                color: 'white',
                                                fontWeight: '900',
                                                fontSize: '0.8rem',
                                                letterSpacing: '0.5px',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                                            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                                        >
                                            Apply Now
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>


            {/* Application Form Modal */}
            <AnimatePresence>
                {isApplying && (
                    <div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            backgroundColor: 'rgba(0,0,0,0.85)',
                            backdropFilter: 'blur(8px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 3000,
                            padding: '2rem'
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 50, scale: 0.95 }}
                            style={{
                                background: 'white',
                                width: '100%',
                                maxWidth: '540px',
                                borderRadius: '20px',
                                padding: '2rem',
                                position: 'relative',
                                boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
                                overflow: 'hidden'
                            }}
                        >
                            {!appStatus.success ? (
                                <>
                                    <button
                                        onClick={() => setIsApplying(false)}
                                        style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}
                                    >
                                        <X size={24} />
                                    </button>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <h2 style={{ fontSize: '1.5rem', color: 'black', marginBottom: '0.25rem' }}>Submit Application</h2>
                                        <p style={{ color: '#666', fontSize: '0.9rem' }}>
                                            Applying for: <strong style={{ color: 'var(--primary-color)' }}>{selectedJob?.title || 'General Role'}</strong>
                                        </p>
                                    </div>

                                    <form onSubmit={handleAppSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                            <div>
                                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.4rem' }}>FULL NAME *</label>
                                                <input
                                                    required
                                                    type="text"
                                                    value={appData.name}
                                                    onChange={(e) => setAppData({ ...appData, name: e.target.value })}
                                                    style={{ width: '100%', padding: '0.7rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.4rem' }}>PHONE NUMBER *</label>
                                                <div style={{ position: 'relative' }}>
                                                    <span style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: '#666' }}><Phone size={14} /></span>
                                                    <input
                                                        required
                                                        type="tel"
                                                        value={appData.phone}
                                                        onChange={(e) => setAppData({ ...appData, phone: e.target.value })}
                                                        style={{ width: '100%', padding: '0.7rem 0.7rem 0.7rem 2.2rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
                                                        placeholder="+91 9876543210"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '0.75rem' }}>
                                            <div>
                                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.4rem' }}>EMAIL ADDRESS *</label>
                                                <input
                                                    required
                                                    type="email"
                                                    value={appData.email}
                                                    onChange={(e) => setAppData({ ...appData, email: e.target.value })}
                                                    style={{ width: '100%', padding: '0.7rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
                                                    placeholder="john@example.com"
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.4rem' }}>EXPERIENCE *</label>
                                                <input
                                                    required
                                                    type="text"
                                                    value={appData.experience}
                                                    onChange={(e) => setAppData({ ...appData, experience: e.target.value })}
                                                    style={{ width: '100%', padding: '0.7rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '0.9rem' }}
                                                    placeholder="e.g., 2+ Yrs"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.4rem' }}>RESUME (PDF/WORD) *</label>
                                            <div
                                                onClick={() => fileInputRef.current.click()}
                                                style={{
                                                    border: '2px dashed #ddd',
                                                    padding: '1rem',
                                                    borderRadius: '10px',
                                                    textAlign: 'center',
                                                    cursor: 'pointer',
                                                    background: appData.resume ? '#f0fff4' : '#fcfcfc',
                                                    borderColor: appData.resume ? '#22c55e' : '#ddd',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                <input
                                                    type="file"
                                                    ref={fileInputRef}
                                                    onChange={handleFileChange}
                                                    style={{ display: 'none' }}
                                                    accept=".pdf,.doc,.docx"
                                                />
                                                {appData.resume ? (
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#16a34a' }}>
                                                        <CheckCircle size={20} />
                                                        <span style={{ fontWeight: '600' }}>{appData.resume.name}</span>
                                                    </div>
                                                ) : (
                                                    <div style={{ color: '#666' }}>
                                                        <Upload size={20} style={{ marginBottom: '0.3rem' }} />
                                                        <div style={{ fontSize: '0.9rem' }}>Click to upload your resume</div>
                                                        <div style={{ fontSize: '0.7rem', marginTop: '0.1rem' }}>Max size: 2MB</div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {appStatus.error && (
                                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#ef4444', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                    <AlertCircle size={14} /> {appStatus.error}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <button
                                            disabled={appStatus.loading}
                                            type="submit"
                                            className="btn btn-primary"
                                            style={{
                                                marginTop: '0.5rem',
                                                padding: '0.8rem',
                                                width: '100%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.75rem',
                                                border: 'none',
                                                borderRadius: '10px',
                                                color: 'black',
                                                fontWeight: '800',
                                                cursor: appStatus.loading ? 'not-allowed' : 'pointer',
                                                opacity: appStatus.loading ? 0.7 : 1
                                            }}
                                        >
                                            {appStatus.loading ? (
                                                <><div className="loader" style={{ width: '20px', height: '20px' }}></div> Sending...</>
                                            ) : (
                                                <><Send size={18} /> SUBMIT APPLICATION</>
                                            )}
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', damping: 10 }}
                                        style={{ display: 'inline-flex', background: '#dcfce7', color: '#166534', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}
                                    >
                                        <CheckCircle size={48} />
                                    </motion.div>
                                    <h2 style={{ fontSize: '2rem', color: 'black', marginBottom: '1rem' }}>Success!</h2>
                                    <p style={{ color: '#666', fontSize: '1.1rem', lineHeight: '1.6' }}>
                                        Thank you, <strong style={{ color: 'black' }}>{appData.name}</strong>!<br />
                                        Your application has been submitted successfully. Our HR team will review your profile and get back to you soon.
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* CTA / Application */}
            <section className="section" style={{ background: 'white', textAlign: 'center' }}>
                <div className="container">
                    <div style={{ background: 'var(--text-heading)', borderRadius: '12px', padding: '3rem', color: 'white' }}>
                        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Don't see a matching role?</h2>
                        <p style={{ fontSize: '1.1rem', color: '#ccc', marginBottom: '2rem' }}>
                            We are always interested in meeting talented people. Send your resume to our HR team for future consideration.
                        </p>
                        <button
                            onClick={() => setIsApplying(true)}
                            className="btn btn-primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: 'none', cursor: 'pointer' }}
                        >
                            <Mail size={20} /> Apply for Future Role
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

const Career = () => (
    <GoogleReCaptchaProvider reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}>
        <CareerContent />
    </GoogleReCaptchaProvider>
);

export default Career;
