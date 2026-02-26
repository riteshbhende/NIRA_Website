import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Briefcase, MapPin, Users, Calendar, DollarSign, X, Check, Clock } from 'lucide-react';
import { db } from '../../config/firebase';
import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';

const AdminCareers = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);

    const initialFormState = {
        title: '',
        department: '',
        location: '',
        employmentType: 'Full-time',
        description: '',
        salaryRange: '',
        status: 'active',
        expiryDate: '',
        requirements: ['']
    };

    const [formData, setFormData] = useState(initialFormState);

    useEffect(() => {
        const q = query(collection(db, 'job_roles'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const jobsData = snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    ...data,
                    // Convert Firestore timestamps to string for input[type="date"]
                    expiryDate: data.expiryDate ? new Date(data.expiryDate.seconds * 1000).toISOString().split('T')[0] : ''
                };
            });
            setJobs(jobsData);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this job role? This action cannot be undone.')) {
            try {
                await deleteDoc(doc(db, 'job_roles', id));
            } catch (error) {
                alert('Error deleting job: ' + error.message);
            }
        }
    };

    const handleEdit = (job) => {
        setEditingJob(job);
        setFormData({
            title: job.title || '',
            department: job.department || '',
            location: job.location || '',
            employmentType: job.employmentType || 'Full-time',
            description: job.description || '',
            salaryRange: job.salaryRange || '',
            status: job.status || 'active',
            expiryDate: job.expiryDate || '',
            requirements: job.requirements && job.requirements.length > 0 ? job.requirements : ['']
        });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingJob(null);
        setFormData(initialFormState);
        setIsModalOpen(true);
    };

    const handleRequirementChange = (index, value) => {
        const newRequirements = [...formData.requirements];
        newRequirements[index] = value;
        setFormData({ ...formData, requirements: newRequirements });
    };

    const addRequirement = () => {
        setFormData({ ...formData, requirements: [...formData.requirements, ''] });
    };

    const removeRequirement = (index) => {
        if (formData.requirements.length === 1) return;
        const newRequirements = formData.requirements.filter((_, i) => i !== index);
        setFormData({ ...formData, requirements: newRequirements });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const submissionData = {
            ...formData,
            // Filter out empty requirements
            requirements: formData.requirements.filter(req => req.trim() !== ''),
            // Convert expiryDate string back to Firestore Timestamp
            expiryDate: formData.expiryDate ? Timestamp.fromDate(new Date(formData.expiryDate)) : null
        };

        try {
            if (editingJob) {
                await updateDoc(doc(db, 'job_roles', editingJob.id), submissionData);
            } else {
                await addDoc(collection(db, 'job_roles'), {
                    ...submissionData,
                    createdAt: serverTimestamp()
                });
            }
            setIsModalOpen(false);
            setFormData(initialFormState);
        } catch (error) {
            alert('Error saving job: ' + error.message);
        }
    };

    const toggleStatus = async (job) => {
        const newStatus = job.status === 'active' ? 'closed' : 'active';
        try {
            await updateDoc(doc(db, 'job_roles', job.id), { status: newStatus });
        } catch (error) {
            alert('Error toggling status: ' + error.message);
        }
    };

    return (
        <div className="plus-jakarta-sans">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Job Roles</h1>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Manage career opportunities and open positions at NIRA Industries.</p>
                </div>
                <button
                    onClick={handleAdd}
                    style={{
                        backgroundColor: '#FFC03D',
                        color: '#000',
                        padding: '0.75rem 1.5rem',
                        border: 'none',
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        borderRadius: '0'
                    }}
                >
                    <Plus size={18} />
                    POST NEW JOB
                </button>
            </div>

            {/* Jobs Table */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #eee', overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ padding: '3rem', textAlign: 'center' }}>Loading job roles...</div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ backgroundColor: '#111', color: '#fff' }}>
                            <tr>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ROLE TITLE</th>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>DEPARTMENT</th>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>STATUS</th>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody style={{ color: '#444' }}>
                            {jobs.map((job) => (
                                <tr key={job.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <div style={{ fontWeight: '700', fontSize: '1rem', color: '#111', marginBottom: '0.25rem' }}>{job.title}</div>
                                        <div style={{ fontSize: '0.8rem', color: '#888', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <Briefcase size={12} /> {job.employmentType} • <MapPin size={12} /> {job.location}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                            <Users size={14} color="#FFC03D" />
                                            {job.department}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <button
                                            onClick={() => toggleStatus(job)}
                                            style={{
                                                padding: '0.4rem 0.8rem',
                                                fontSize: '0.75rem',
                                                fontWeight: '700',
                                                border: 'none',
                                                cursor: 'pointer',
                                                backgroundColor: job.status === 'active' ? '#dcfce7' : '#fee2e2',
                                                color: job.status === 'active' ? '#166534' : '#991b1b',
                                                borderRadius: '4px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.3rem'
                                            }}
                                        >
                                            {job.status === 'active' ? <Check size={12} /> : <X size={12} />}
                                            {job.status.toUpperCase()}
                                        </button>
                                    </td>
                                    <td style={{ padding: '1.5rem 2rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button onClick={() => handleEdit(job)} title="Edit" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#444' }}>
                                                <Edit2 size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(job.id)} title="Delete" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {jobs.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
                                        No job roles found. Create one to get started.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    backdropFilter: 'blur(4px)'
                }}>
                    <div style={{
                        backgroundColor: '#fff',
                        width: '100%',
                        maxWidth: '700px',
                        maxHeight: '90vh',
                        padding: '3rem',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                        overflowY: 'auto'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', textTransform: 'uppercase' }}>
                                {editingJob ? 'Edit Job Role' : 'Add New Job Role'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>JOB TITLE *</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        placeholder="e.g. Frontend Developer"
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>DEPARTMENT *</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                        placeholder="e.g. Engineering"
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>LOCATION *</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        placeholder="e.g. Mumbai"
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>EMPLOYMENT TYPE</label>
                                    <select
                                        value={formData.employmentType}
                                        onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    >
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>SALARY RANGE</label>
                                    <input
                                        type="text"
                                        value={formData.salaryRange}
                                        onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                                        placeholder="e.g. 9000-17000"
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>EXPIRY DATE</label>
                                    <input
                                        type="date"
                                        value={formData.expiryDate}
                                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>INITIAL STATUS</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    >
                                        <option value="active">Active</option>
                                        <option value="closed">Closed</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>DESCRIPTION *</label>
                                    <textarea
                                        required
                                        rows="3"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="We are looking for..."
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem', resize: 'vertical' }}
                                    ></textarea>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>REQUIREMENTS (Array)</label>
                                    {formData.requirements.map((req, index) => (
                                        <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <input
                                                type="text"
                                                value={req}
                                                onChange={(e) => handleRequirementChange(index, e.target.value)}
                                                placeholder={`Requirement #${index + 1}`}
                                                style={{ flex: 1, padding: '0.6rem', border: '1px solid #ddd', fontSize: '0.85rem' }}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeRequirement(index)}
                                                style={{ background: '#fee2e2', border: 'none', color: '#991b1b', cursor: 'pointer', padding: '0 0.5rem' }}
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addRequirement}
                                        style={{
                                            backgroundColor: '#f5f5f5',
                                            border: '1px dashed #ccc',
                                            width: '100%',
                                            padding: '0.5rem',
                                            fontSize: '0.8rem',
                                            fontWeight: '700',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.4rem'
                                        }}
                                    >
                                        <Plus size={14} /> ADD REQUIREMENT
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button
                                    type="submit"
                                    style={{
                                        flex: 1,
                                        backgroundColor: '#111',
                                        color: '#fff',
                                        padding: '1rem',
                                        border: 'none',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        textTransform: 'uppercase',
                                        fontSize: '0.85rem',
                                        letterSpacing: '1px'
                                    }}
                                >
                                    {editingJob ? 'Update Job Role' : 'Post Job'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={{
                                        flex: 1,
                                        backgroundColor: '#eee',
                                        color: '#333',
                                        padding: '1rem',
                                        border: 'none',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        textTransform: 'uppercase',
                                        fontSize: '0.85rem',
                                        letterSpacing: '1px'
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCareers;
