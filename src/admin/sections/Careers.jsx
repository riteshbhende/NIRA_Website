import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Briefcase, MapPin, Users } from 'lucide-react';

const AdminCareers = () => {
    // Mock data for initial display
    const [jobs, setJobs] = useState([
        { id: 1, title: 'Senior CNC Machine Operator', department: 'Production', location: 'Ahmedabad, Gujarat', type: 'Full-time', description: 'Experienced operator for 5-axis CNC machines with focus on precision components.' },
        { id: 2, title: 'Quality Assurance Engineer', department: 'Quality', location: 'Ahmedabad, Gujarat', type: 'Full-time', description: 'Responsible for monitoring production quality and maintaining IATF 16949 standards.' },
        { id: 3, title: 'Design Engineer (SolidWorks)', department: 'R&D', location: 'Pune, Maharashtra', type: 'Full-time', description: 'Product design and manufacturing process development for wire forms.' },
        { id: 4, title: 'Production Manager', department: 'Operations', location: 'Ahmedabad, Gujarat', type: 'Full-time', description: 'Overseeing daily production targets and workforce management.' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [formData, setFormData] = useState({ title: '', department: '', location: '', type: 'Full-time', description: '' });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this job role? This action cannot be undone.')) {
            setJobs(jobs.filter(j => j.id !== id));
        }
    };

    const handleEdit = (job) => {
        setEditingJob(job);
        setFormData({
            title: job.title,
            department: job.department,
            location: job.location,
            type: job.type,
            description: job.description
        });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingJob(null);
        setFormData({ title: '', department: '', location: '', type: 'Full-time', description: '' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingJob) {
            setJobs(jobs.map(j => j.id === editingJob.id ? { ...j, ...formData } : j));
        } else {
            setJobs([{ ...formData, id: Date.now() }, ...jobs]);
        }
        setIsModalOpen(false);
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
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: '#111', color: '#fff' }}>
                        <tr>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ROLE TITLE</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>DEPARTMENT</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>LOCATION</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody style={{ color: '#444' }}>
                        {jobs.map((job) => (
                            <tr key={job.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ fontWeight: '700', fontSize: '1rem', color: '#111', marginBottom: '0.25rem' }}>{job.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>{job.type}</div>
                                </td>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                        <Users size={14} color="#FFC03D" />
                                        {job.department}
                                    </div>
                                </td>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                        <MapPin size={14} color="#FFC03D" />
                                        {job.location}
                                    </div>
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
                    </tbody>
                </table>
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
                        maxWidth: '600px',
                        padding: '3rem',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '2rem', textTransform: 'uppercase' }}>
                            {editingJob ? 'Edit Job Role' : 'Add New Job Role'}
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>JOB TITLE</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>DEPARTMENT</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>LOCATION</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>JOB TYPE</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                    >
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>DESCRIPTION</label>
                                    <textarea
                                        rows="4"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem', resize: 'vertical' }}
                                    ></textarea>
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
