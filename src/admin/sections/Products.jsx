import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const AdminProducts = () => {
    // Mock data for initial display
    const [products, setProducts] = useState([
        { id: 1, name: 'CNC Wire Bending Assembly', description: 'Precision 3D wire formed assembly for automotive seating systems.', image: '/images/Products/CNC_road_assembly.jpg.jpeg' },
        { id: 2, name: 'Industrial Wire Form A', description: 'High-durability metal wires for industrial applications.', image: '/images/Products/CNC_wires.png' },
        { id: 3, name: 'Custom Bent Component', description: 'Bespoke tube and wire bending for specialized machinery.', image: '/images/Products/Custom_bent.jpg.jpeg' },
        { id: 4, name: 'Foam Wire Frame', description: 'Mission-critical wire frame for automotive foam molding.', image: '/images/Products/foam_wire_final.jpg.jpeg' },
        { id: 5, name: 'Zigzag Spring Component', description: 'Precision zigzag spring for seating and comfort systems.', image: '/images/Products/product-zigzag.jpg.jpeg' },
        { id: 6, name: 'Sheet Metal Stamping Part', description: 'Heavy-duty sheet metal stamped component for industrial systems.', image: '/images/Products/stamping.png' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '' });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({ name: product.name, description: product.description });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setFormData({ name: '', description: '' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingProduct) {
            setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...formData } : p));
        } else {
            setProducts([...products, { ...formData, id: Date.now(), image: 'https://via.placeholder.com/150' }]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="plus-jakarta-sans">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase' }}>Products</h1>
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
                    ADD PRODUCT
                </button>
            </div>

            {/* Products Table */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #eee', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: '#111', color: '#fff' }}>
                        <tr>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>IMAGE</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>NAME</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>DESCRIPTION</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody style={{ color: '#444' }}>
                        {products.map((product) => (
                            <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ width: '60px', height: '60px', backgroundColor: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <img src={product.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                    </div>
                                </td>
                                <td style={{ padding: '1.5rem 2rem', fontWeight: '700', fontSize: '0.9rem', color: '#111' }}>{product.name}</td>
                                <td style={{ padding: '1.5rem 2rem', fontSize: '0.9rem', maxWidth: '300px' }}>{product.description}</td>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <button onClick={() => handleEdit(product)} title="Edit" style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#666' }}>
                                            <Edit2 size={18} />
                                        </button>
                                        <button onClick={() => handleDelete(product.id)} title="Delete" style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#F44336' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{ backgroundColor: '#fff', padding: '3rem', width: '100%', maxWidth: '500px', boxShadow: '0 25px 50px rgba(0,0,0,0.2)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Product Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', outline: 'none' }}
                                />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Description</label>
                                <textarea
                                    rows="4"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', outline: 'none', resize: 'none' }}
                                />
                            </div>
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Image Upload</label>
                                <input type="file" style={{ fontSize: '0.85rem' }} />
                                <p style={{ fontSize: '0.7rem', color: '#888', marginTop: '0.5rem' }}>Accepted formats: JPG, PNG, AVIF (Max 2MB)</p>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    type="submit"
                                    style={{ flex: 1, backgroundColor: '#FFC03D', color: '#000', padding: '1rem', border: 'none', fontWeight: '700', cursor: 'pointer' }}
                                >
                                    SAVE PRODUCT
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={{ flex: 1, backgroundColor: '#eee', color: '#333', padding: '1rem', border: 'none', fontWeight: '700', cursor: 'pointer' }}
                                >
                                    CANCEL
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
