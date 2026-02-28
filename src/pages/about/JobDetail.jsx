import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase, MapPin, IndianRupee, Users, ListChecks,
    ChevronLeft, Send, CheckCircle, Clock, Calendar,
    ShieldCheck, Share2, Phone, Mail, Upload, X, AlertCircle
} from 'lucide-react';
import { db, storage } from '../../config/firebase';
import { doc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import PageHero from '../../components/PageHero';

const JobDetailContent = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isApplying, setIsApplying] = useState(false);

    const [appData, setAppData] = useState({
        name: '', email: '', phone: '', experience: '', resume: null, message: ''
    });

    const [appStatus, setAppStatus] = useState({
        loading: false, success: false, error: null
    });

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const docRef = doc(db, 'job_roles', jobId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setJob({ id: docSnap.id, ...docSnap.data() });
                } else {
                    console.error("No such job!");
                    navigate('/careers');
                }
            } catch (err) {
                console.error("Error fetching job:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [jobId, navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                setAppStatus({ ...appStatus, error: 'Max 2MB' });
                return;
            }
            const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowed.includes(file.type)) {
                setAppStatus({ ...appStatus, error: 'PDF/Word only' });
                return;
            }
            setAppData({ ...appData, resume: file });
            setAppStatus({ ...appStatus, error: null });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!appData.resume) {
            setAppStatus({ ...appStatus, error: 'Resume required' });
            return;
        }

        if (appData.phone.replace(/\D/g, '').length < 10) {
            setAppStatus({ ...appStatus, error: 'Enter valid 10-digit phone number' });
            return;
        }

        setAppStatus({ ...appStatus, loading: true, error: null });

        try {
            if (!executeRecaptcha) throw new Error('Security Failed');
            const token = await executeRecaptcha('job_apply');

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
                    subject: `Job Application: ${job.title}`,
                    message: `A new job application has been submitted for the role of ${job.title}.\n\n` +
                        `APPLICANT DETAILS:\n` +
                        `------------------\n` +
                        `Name: ${appData.name}\n` +
                        `Email: ${appData.email}\n` +
                        `Phone: ${appData.phone}\n` +
                        `Experience: ${appData.experience}\n` +
                        `Job Role: ${job.title}\n\n` +
                        `Note: This application was verified via secure reCAPTCHA. Resume is attached.`,
                    recaptchaToken: token,
                    attachment: {
                        filename: appData.resume.name,
                        content: fileBase64
                    }
                }),
            });

            if (!response.ok) throw new Error('Failed to send application.');

            setAppStatus({ ...appStatus, loading: false, success: true });
            setTimeout(() => {
                setIsApplying(false);
                setAppStatus({ loading: false, success: false, error: null });
            }, 3000);

        } catch (err) {
            setAppStatus({ ...appStatus, loading: false, error: err.message });
        }
    };

    if (loading) return <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="loader">...</div></div>;
    if (!job) return null;

    return (
        <div className="page-wrapper" style={{ background: '#f8f9fa' }}>
            <PageHero path={['Home', 'Careers', job.title]} backgroundImage="/images/hero/Career.avif" />

            <section className="section" style={{ padding: '2rem 0' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <Link to="/careers" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-color)', fontWeight: '600', marginBottom: '1rem', textDecoration: 'none', fontSize: '0.85rem' }}>
                        <ChevronLeft size={16} /> Back
                    </Link>

                    <div className="grid grid-3" style={{ gap: '1.5rem', alignItems: 'start' }}>
                        <div style={{ gridColumn: 'span 2' }}>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                whileHover={{ borderColor: 'var(--primary-color)' }}
                                style={{
                                    background: 'white',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                                    border: '1px solid #f0f0f0',
                                    transition: 'border-color 0.3s ease'
                                }}
                            >
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <span style={{ background: 'var(--primary-color)', color: 'black', padding: '0.2rem 0.6rem', borderRadius: '100px', fontSize: '0.65rem', fontWeight: '800' }}>{job.department}</span>
                                        <span style={{ border: '1px solid #ddd', padding: '0.2rem 0.6rem', borderRadius: '100px', fontSize: '0.65rem' }}>{job.employmentType || job.type}</span>
                                    </div>
                                    <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'black', marginBottom: '0.75rem' }}>{job.title}</h1>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: '#666', fontSize: '0.8rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={14} color="var(--primary-color)" /> {job.location}</span>
                                        {job.salaryRange && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><IndianRupee size={14} color="var(--primary-color)" /> {job.salaryRange}</span>}
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.75rem', borderLeft: '3px solid var(--primary-color)', paddingLeft: '0.75rem' }}>Description</h3>
                                    <p style={{ color: '#444', lineHeight: '1.5', fontSize: '0.85rem', whiteSpace: 'pre-wrap' }}>{job.description}</p>
                                </div>

                                {job.requirements?.length > 0 && (
                                    <div>
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.75rem', borderLeft: '3px solid var(--primary-color)', paddingLeft: '0.75rem' }}>Requirements</h3>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                            {job.requirements.map((req, i) => (
                                                <motion.div
                                                    key={i}
                                                    whileHover={{ borderColor: 'var(--primary-color)', y: -2 }}
                                                    style={{
                                                        display: 'flex',
                                                        gap: '0.5rem',
                                                        background: '#fcfcfc',
                                                        padding: '0.75rem',
                                                        borderRadius: '8px',
                                                        border: '1px solid #f0f0f0',
                                                        fontSize: '0.8rem',
                                                        color: '#555',
                                                        transition: 'border-color 0.3s ease'
                                                    }}
                                                >
                                                    <span style={{ color: 'var(--primary-color)', fontWeight: '900' }}>•</span> {req}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </div>

                        <div style={{ position: 'sticky', top: '100px' }}>
                            <motion.div
                                whileHover={{ borderColor: 'var(--primary-color)', transform: 'translateY(-2px)' }}
                                style={{
                                    background: 'white',
                                    color: 'var(--text-dark)',
                                    padding: '1.5rem',
                                    borderRadius: '16px',
                                    border: '1px solid #f0f0f0',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'black' }}>Apply Now</h3>
                                <p style={{ color: '#666', fontSize: '0.8rem', marginBottom: '1.5rem' }}>Join the team at NIRA Industries.</p>
                                <button onClick={() => setIsApplying(true)} className="btn btn-primary" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', fontSize: '0.9rem', fontWeight: '800', border: 'none', color: 'black' }}>
                                    APPLY FOR THIS ROLE
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {isApplying && (
                    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3000, padding: '1rem' }}>
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ background: 'white', width: '100%', maxWidth: '480px', borderRadius: '16px', padding: '1.5rem', position: 'relative' }}>
                            {!appStatus.success ? (
                                <>
                                    <button onClick={() => setIsApplying(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
                                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Submit Application</h2>
                                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                            <input required placeholder="Name" style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} onChange={e => setAppData({ ...appData, name: e.target.value })} />
                                            <input required placeholder="Phone" style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} onChange={e => setAppData({ ...appData, phone: e.target.value })} />
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '0.75rem' }}>
                                            <input required type="email" placeholder="Email" style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} onChange={e => setAppData({ ...appData, email: e.target.value })} />
                                            <input required placeholder="Exp. (Yrs)" style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '0.85rem' }} onChange={e => setAppData({ ...appData, experience: e.target.value })} />
                                        </div>
                                        <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '10px', border: '2px dashed #eee', textAlign: 'center' }}>
                                            <input type="file" onChange={handleFileChange} style={{ opacity: 0, position: 'absolute', width: '1px' }} id="file-up" />
                                            <label htmlFor="file-up" style={{ cursor: 'pointer', fontSize: '0.8rem', color: '#666' }}>
                                                <Upload size={16} style={{ display: 'block', margin: '0 auto 0.3rem' }} />
                                                {appData.resume ? <span style={{ color: 'green' }}>{appData.resume.name}</span> : 'Upload Resume (PDF - Max 2MB)'}
                                            </label>
                                        </div>
                                        {appStatus.error && <p style={{ color: 'red', fontSize: '0.75rem' }}><AlertCircle size={12} /> {appStatus.error}</p>}
                                        <button disabled={appStatus.loading} className="btn btn-primary" style={{ padding: '0.75rem', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '800', color: 'black', fontSize: '0.85rem' }}>
                                            {appStatus.loading ? '...' : 'SUBMIT APPLICATION'}
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                                    <CheckCircle size={40} color="green" style={{ marginBottom: '0.75rem' }} />
                                    <h3 style={{ fontSize: '1.25rem' }}>Success!</h3>
                                    <p style={{ fontSize: '0.85rem' }}>Application received.</p>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const JobDetail = () => (
    <GoogleReCaptchaProvider reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}>
        <JobDetailContent />
    </GoogleReCaptchaProvider>
);

export default JobDetail;
