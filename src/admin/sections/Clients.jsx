import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Loader2 } from 'lucide-react';
import { db, storage } from '../../config/firebase';
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';
import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from 'firebase/storage';

const AdminClients = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({ name: '', photo: null });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            setLoading(true);
            const clientsRef = collection(db, 'clients');
            const q = query(clientsRef, orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(q);

            const data = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            setClients(data);
        } catch (err) {
            console.error('Error fetching clients:', err.message);
            setError('Failed to fetch clients');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, photoUrl) => {
        if (!window.confirm('Are you sure you want to delete this client?')) return;

        try {
            setError('');
            setSuccess('');

            // 1. Delete document from Firestore
            await deleteDoc(doc(db, 'clients', id));

            // 2. Try to delete the photo from storage if it exists and is a firebase storage URL
            if (photoUrl && photoUrl.includes('firebasestorage')) {
                try {
                    const photoRef = ref(storage, photoUrl);
                    await deleteObject(photoRef);
                } catch (storageErr) {
                    console.error('Photo deletion error (non-critical):', storageErr);
                }
            }

            setSuccess('Client deleted successfully');
            setClients(prev => prev.filter(c => c.id !== id));

        } catch (err) {
            setError('Failed to delete client: ' + err.message);
        }
    };

    const handleAdd = () => {
        setFormData({ name: '', photo: null });
        setError('');
        setSuccess('');
        setIsModalOpen(true);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                setError('File size exceeds 2MB limit');
                e.target.value = null;
                return;
            }
            setFormData({ ...formData, photo: file });
            setError('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.photo) {
            setError('Please provide both name and photo');
            return;
        }

        try {
            setSubmitting(true);
            setError('');

            // 1. Upload image to Firebase Storage
            const fileExt = formData.photo.name.split('.').pop();
            const fileName = `client-photos/${Date.now()}.${fileExt}`;
            const storageRef = ref(storage, fileName);

            const snapshot = await uploadBytes(storageRef, formData.photo);

            // 2. Get download URL
            const downloadURL = await getDownloadURL(snapshot.ref);

            // 3. Add document to Firestore
            await addDoc(collection(db, 'clients'), {
                name: formData.name,
                photo: downloadURL,
                createdAt: serverTimestamp()
            });

            setSuccess('Client added successfully!');
            setIsModalOpen(false);

            // Clear cache for Home Page
            localStorage.removeItem('nira_clients_data');

            fetchClients();
        } catch (err) {
            setError('Operation failed: ' + err.message);
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancel = () => {
        setIsModalOpen(false);
        setError('');
    };

    return (
        <div className="plus-jakarta-sans">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Clients</h1>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Manage company partners and client logos from Firebase.</p>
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
                    ADD NEW CLIENT
                </button>
            </div>

            {success && (
                <div style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '1rem', marginBottom: '2rem', borderLeft: '4px solid #22c55e' }}>
                    {success}
                </div>
            )}

            {error && (
                <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '1rem', marginBottom: '2rem', borderLeft: '4px solid #ef4444' }}>
                    {error}
                </div>
            )}

            {/* Clients Table */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #eee', overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ padding: '4rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
                        <Loader2 className="animate-spin" size={24} />
                        <span>Loading clients...</span>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ backgroundColor: '#111', color: '#fff' }}>
                            <tr>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>LOGO</th>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>COMPANY NAME</th>
                                <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody style={{ color: '#444' }}>
                            {clients.length > 0 ? (
                                clients.map((client) => (
                                    <tr key={client.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '1.5rem 2rem' }}>
                                            <div style={{
                                                width: '100px',
                                                height: '50px',
                                                backgroundColor: '#f9f9f9',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                padding: '5px'
                                            }}>
                                                <img src={client.photo} alt={client.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                            </div>
                                        </td>
                                        <td style={{ padding: '1.5rem 2rem', fontWeight: '700', fontSize: '0.95rem', color: '#111' }}>{client.name}</td>
                                        <td style={{ padding: '1.5rem 2rem' }}>
                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                <button onClick={() => handleDelete(client.id, client.photo)} title="Delete" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>No clients found in database.</td>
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
                        maxWidth: '500px',
                        padding: '3rem',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '2rem', textTransform: 'uppercase' }}>
                            Add New Client
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>COMPANY NAME</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                        placeholder="e.g. Tesla"
                                        disabled={submitting}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', color: '#666' }}>COMPANY LOGO</label>
                                    <input
                                        required
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        style={{ width: '100%', padding: '0.8rem', border: '1px solid #ddd', fontSize: '0.9rem' }}
                                        disabled={submitting}
                                    />
                                    <p style={{ fontSize: '0.7rem', color: '#888', marginTop: '0.4rem' }}>Maximum file size: 2MB</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    style={{
                                        flex: 2,
                                        backgroundColor: '#111',
                                        color: '#fff',
                                        padding: '1rem',
                                        border: 'none',
                                        fontWeight: '700',
                                        cursor: submitting ? 'not-allowed' : 'pointer',
                                        textTransform: 'uppercase',
                                        fontSize: '0.85rem',
                                        letterSpacing: '1px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="animate-spin" size={18} />
                                            UPLOADING...
                                        </>
                                    ) : 'ADD CLIENT'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    disabled={submitting}
                                    style={{
                                        flex: 1,
                                        backgroundColor: '#eee',
                                        color: '#333',
                                        padding: '1rem',
                                        border: 'none',
                                        fontWeight: '700',
                                        cursor: submitting ? 'not-allowed' : 'pointer',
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

            <style>{`
                .animate-spin {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default AdminClients;
