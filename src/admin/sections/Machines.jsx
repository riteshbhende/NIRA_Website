import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const AdminMachines = () => {
    const [machines, setMachines] = useState([
        { id: 1, name: '3-AXIS TUBE BENDING', description: 'Advanced tube bending for high-precision geometries and automotive systems.', image: '/images/Machines/3-axis-tube-bending-machines.png' },
        { id: 2, name: '6 KW LASER CUTTING', description: 'High-power fiber laser cutting for precision metal profiling with clean edges.', image: '/images/Machines/6 KW Laser Cutting Machine.jpg.jpeg' },
        { id: 3, name: 'CNC 5 AXIS WIRE BENDING', description: 'Advanced 5-axis capability for complex 3D wire forms and high repeatability.', image: '/images/Machines/CNC 5 AXIS WIRE BENDING Machine.jpg.jpeg' },
        { id: 4, name: 'ROBOT WELDING CELL', description: 'Automated robotic MIG and Spot welding for consistent joinery and high output.', image: '/images/Machines/Robot Cell.png' },
        { id: 5, name: 'PANASONIC MIG WELDING', description: 'Professional-grade MIG welding machines for critical structural components.', image: '/images/Machines/Panasonic MIG Welding Machine.jpg.jpeg' },
        { id: 6, name: 'SPOT CUM PROJECTION WELDING', description: 'Efficient localized metal joining for automotive bodies and reinforcements.', image: '/images/Machines/Spot Cum Projection Welding Machines.jpg.jpeg' },
        { id: 7, name: 'ORBITAL RIVETING', description: 'Permanent mechanical assembly for secure components and heavy-duty usage.', image: '/images/Machines/Orbital Riveting Machine.jpg.jpeg' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMachine, setEditingMachine] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '' });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this machine record?')) {
            setMachines(machines.filter(m => m.id !== id));
        }
    };

    const handleEdit = (machine) => {
        setEditingMachine(machine);
        setFormData({ name: machine.name, description: machine.description });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingMachine(null);
        setFormData({ name: '', description: '' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingMachine) {
            setMachines(machines.map(m => m.id === editingMachine.id ? { ...m, ...formData } : m));
        } else {
            setMachines([...machines, { ...formData, id: Date.now(), image: 'https://via.placeholder.com/150' }]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="plus-jakarta-sans">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase' }}>Machines</h1>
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
                        gap: '0.5rem'
                    }}
                >
                    <Plus size={18} />
                    ADD MACHINE
                </button>
            </div>

            <div style={{ backgroundColor: '#fff', border: '1px solid #eee' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: '#111', color: '#fff' }}>
                        <tr>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>MACHINE PHOTO</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>MACHINE NAME</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>CAPABILITIES / DESCRIPTION</th>
                            <th style={{ padding: '1.25rem 2rem', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '700' }}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody style={{ color: '#444' }}>
                        {machines.map((machine) => (
                            <tr key={machine.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ width: '80px', height: '60px', backgroundColor: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <img src={machine.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                    </div>
                                </td>
                                <td style={{ padding: '1.5rem 2rem', fontWeight: '700', fontSize: '0.9rem', color: '#111' }}>{machine.name}</td>
                                <td style={{ padding: '1.5rem 2rem', fontSize: '0.9rem', maxWidth: '400px' }}>{machine.description}</td>
                                <td style={{ padding: '1.5rem 2rem' }}>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <button onClick={() => handleEdit(machine)} title="Edit" style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#666' }}>
                                            <Edit2 size={18} />
                                        </button>
                                        <button onClick={() => handleDelete(machine.id)} title="Delete" style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#F44336' }}>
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
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{ backgroundColor: '#fff', padding: '3rem', width: '100%', maxWidth: '500px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {editingMachine ? 'Edit Machine' : 'Add New Machine'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Machine Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', outline: 'none' }}
                                />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Capabilities / Description</label>
                                <textarea
                                    rows="4"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', outline: 'none', resize: 'none' }}
                                />
                            </div>
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Machine Photo</label>
                                <input type="file" style={{ fontSize: '0.85rem' }} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    type="submit"
                                    style={{ flex: 1, backgroundColor: '#FFC03D', color: '#000', padding: '1rem', border: 'none', fontWeight: '700', cursor: 'pointer' }}
                                >
                                    SAVE MACHINE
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

export default AdminMachines;
