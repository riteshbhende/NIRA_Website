import React, { useEffect } from 'react';
import { useNavigate, NavLink, Outlet } from 'react-router-dom';
import { LayoutGrid, AppWindow, Package, LogOut, Briefcase, BadgeCheck, Loader2 } from 'lucide-react';
import logo from '../assets/logo.svg';
import { useAuth } from './context/AuthContext';

const AdminLayout = () => {
    const navigate = useNavigate();
    const { user, loading, logout } = useAuth();

    useEffect(() => {
        if (!loading && !user) {
            navigate('/admin/login');
        }
    }, [user, loading, navigate]);

    if (loading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', color: 'white' }}>
                <Loader2 className="animate-spin" size={40} color="#FFC03D" />
            </div>
        );
    }

    if (!user) return null;

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5', color: '#333', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                backgroundColor: '#111',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 100
            }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'center' }}>
                    <img src={logo} alt="NIRA Industries" style={{ height: '80px', width: 'auto' }} />
                </div>

                <nav style={{ flex: 1, padding: '2rem 0' }}>
                    <NavLink
                        to="/admin/products"
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 2rem',
                            color: isActive ? '#FFC03D' : 'rgba(255,255,255,0.7)',
                            backgroundColor: isActive ? 'rgba(255,192,61,0.1)' : 'transparent',
                            textDecoration: 'none',
                            fontSize: '0.9rem',
                            fontWeight: isActive ? '700' : '500',
                            borderLeft: isActive ? '4px solid #FFC03D' : '4px solid transparent',
                            transition: 'all 0.3s'
                        })}
                    >
                        <Package size={20} />
                        PRODUCTS
                    </NavLink>

                    <NavLink
                        to="/admin/machines"
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 2rem',
                            color: isActive ? '#FFC03D' : 'rgba(255,255,255,0.7)',
                            backgroundColor: isActive ? 'rgba(255,192,61,0.1)' : 'transparent',
                            textDecoration: 'none',
                            fontSize: '0.9rem',
                            fontWeight: isActive ? '700' : '500',
                            borderLeft: isActive ? '4px solid #FFC03D' : '4px solid transparent',
                            transition: 'all 0.3s'
                        })}
                    >
                        <AppWindow size={20} />
                        MACHINES
                    </NavLink>

                    <NavLink
                        to="/admin/careers"
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 2rem',
                            color: isActive ? '#FFC03D' : 'rgba(255,255,255,0.7)',
                            backgroundColor: isActive ? 'rgba(255,192,61,0.1)' : 'transparent',
                            textDecoration: 'none',
                            fontSize: '0.9rem',
                            fontWeight: isActive ? '700' : '500',
                            borderLeft: isActive ? '4px solid #FFC03D' : '4px solid transparent',
                            transition: 'all 0.3s'
                        })}
                    >
                        <Briefcase size={20} />
                        JOB ROLES
                    </NavLink>

                    <NavLink
                        to="/admin/clients"
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 2rem',
                            color: isActive ? '#FFC03D' : 'rgba(255,255,255,0.7)',
                            backgroundColor: isActive ? 'rgba(255,192,61,0.1)' : 'transparent',
                            textDecoration: 'none',
                            fontSize: '0.9rem',
                            fontWeight: isActive ? '700' : '500',
                            borderLeft: isActive ? '4px solid #FFC03D' : '4px solid transparent',
                            transition: 'all 0.3s'
                        })}
                    >
                        <BadgeCheck size={20} />
                        CLIENTS
                    </NavLink>
                </nav>

                <button
                    onClick={handleLogout}
                    style={{
                        padding: '1.5rem 2rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        color: 'rgba(255,255,255,0.5)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderTop: '1px solid #222',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        textAlign: 'left',
                        transition: 'color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.color = '#fff'}
                    onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                >
                    <LogOut size={20} />
                    LOGOUT
                </button>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '260px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <header style={{
                    height: '70px',
                    backgroundColor: '#fff',
                    borderBottom: '1px solid #ddd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    padding: '0 3rem',
                    position: 'sticky',
                    top: 0,
                    zIndex: 90
                }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#111', letterSpacing: '1px' }}>
                        ADMINISTRATOR
                    </div>
                </header>

                <div style={{ padding: '3rem', maxWidth: '1400px' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
